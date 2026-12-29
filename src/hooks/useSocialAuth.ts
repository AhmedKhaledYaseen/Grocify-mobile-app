import { useSignIn, useSignUp } from '@clerk/expo/legacy'
import * as Linking from 'expo-linking'
import { useRouter } from 'expo-router'
import * as WebBrowser from 'expo-web-browser'
import { useEffect, useState } from 'react'
import { Platform } from 'react-native'

import type { AuthProviderId } from '@/constants/auth-theme'

WebBrowser.maybeCompleteAuthSession()

function getClerkErrorMessage(err: unknown): string {
  if (err && typeof err === 'object') {
    const maybeErrors = (err as { errors?: { longMessage?: string; message?: string }[] }).errors
    if (Array.isArray(maybeErrors) && maybeErrors[0]) {
      return maybeErrors[0].longMessage || maybeErrors[0].message || 'Authentication failed.'
    }
    if ('message' in err && typeof (err as { message?: unknown }).message === 'string') {
      return (err as { message: string }).message
    }
  }
  return 'Could not complete sign-in. Please try again.'
}

function getRedirectUrl(): string {
  if (Platform.OS === 'web') {
    return Linking.createURL('sso-callback')
  }
  return 'grocify://sso-callback'
}

export function useSocialAuth() {
  const { signIn, setActive, isLoaded: isSignInLoaded } = useSignIn()
  const { signUp, isLoaded: isSignUpLoaded } = useSignUp()
  const router = useRouter()

  const [loadingProvider, setLoadingProvider] = useState<AuthProviderId | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    if (Platform.OS !== 'android') return
    void WebBrowser.warmUpAsync()
    return () => {
      void WebBrowser.coolDownAsync()
    }
  }, [])

  const signInWithProvider = async (strategy: AuthProviderId) => {
    if (loadingProvider || !isSignInLoaded || !isSignUpLoaded || !signIn || !signUp) return

    setErrorMessage(null)
    setLoadingProvider(strategy)

    let capturedCallbackUrl: string | null = null
    let resolvePendingUrl: ((url: string) => void) | null = null

    const urlSubscription = Linking.addEventListener('url', ({ url }) => {
      if (url.startsWith('grocify://')) {
        capturedCallbackUrl = url
        resolvePendingUrl?.(url)
      }
    })

    try {
      const redirectUrl = getRedirectUrl()
      console.log('[SSO] Starting flow:', { strategy, redirectUrl })

      const createdAttempt = await signIn.create({
        strategy,
        redirectUrl,
      })

      const { externalVerificationRedirectURL } = createdAttempt.firstFactorVerification
      if (!externalVerificationRedirectURL) {
        throw new Error('Missing external verification redirect URL for SSO flow.')
      }

      const authSessionResult = await WebBrowser.openAuthSessionAsync(
        externalVerificationRedirectURL.toString(),
        redirectUrl
      )

      let callbackUrl: string | null =
        authSessionResult.type === 'success' && authSessionResult.url
          ? authSessionResult.url
          : capturedCallbackUrl

      // On Android, AppState can return to 'active' a moment before Linking emits the redirect URL.
      if (!callbackUrl && Platform.OS === 'android' && authSessionResult.type === 'dismiss') {
        callbackUrl = await new Promise<string | null>((resolve) => {
          const timer = setTimeout(() => {
            resolvePendingUrl = null
            resolve(capturedCallbackUrl)
          }, 400)

          resolvePendingUrl = (url) => {
            clearTimeout(timer)
            resolvePendingUrl = null
            resolve(url)
          }
        })
      }

      console.log('[SSO] Auth session finished:', {
        resultType: authSessionResult.type,
        hasCallbackUrl: Boolean(callbackUrl),
        callbackBase: callbackUrl ? callbackUrl.split('?')[0] : null,
      })

      if (!callbackUrl) {
        return
      }

      const parsedUrl = new URL(callbackUrl)
      const rotatingTokenNonce = parsedUrl.searchParams.get('rotating_token_nonce') ?? ''
      console.log('[SSO] Callback params:', {
        hasRotatingTokenNonce: Boolean(rotatingTokenNonce),
        paramKeys: Array.from(parsedUrl.searchParams.keys()),
      })

      const reloadedSignIn = await signIn.reload(
        rotatingTokenNonce ? { rotatingTokenNonce } : undefined
      )

      console.log('[SSO] Reloaded signIn:', {
        status: reloadedSignIn.status,
        firstFactorStatus: reloadedSignIn.firstFactorVerification?.status,
        createdSessionId: reloadedSignIn.createdSessionId,
      })

      let createdSessionId = reloadedSignIn.createdSessionId

      if (reloadedSignIn.firstFactorVerification?.status === 'transferable') {
        const createdSignUp = await signUp.create({ transfer: true })
        console.log('[SSO] Transferred to signUp:', {
          status: createdSignUp.status,
          missingFields: createdSignUp.missingFields,
          unverifiedFields: createdSignUp.unverifiedFields,
          createdSessionId: createdSignUp.createdSessionId,
        })
        createdSessionId = createdSignUp.createdSessionId ?? createdSessionId

        if (!createdSessionId && createdSignUp.status === 'missing_requirements') {
          const missing = createdSignUp.missingFields.join(', ')
          setErrorMessage(
            missing
              ? `Additional fields required to complete sign-up: ${missing}`
              : 'Additional verification is required to finish signing up.'
          )
          return
        }
      }

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId })
        router.replace('/(home)')
        return
      }

      if (!rotatingTokenNonce && reloadedSignIn.firstFactorVerification?.status === 'unverified') {
        setErrorMessage(
          `Add "${redirectUrl}" to Clerk Dashboard → Native applications → Redirect URLs, then try again.`
        )
        return
      }

      setErrorMessage(
        `Sign-in did not complete (status: ${reloadedSignIn.status ?? 'unknown'}). Please try again.`
      )
    } catch (err) {
      console.log('[SSO] Error:', err)
      setErrorMessage(getClerkErrorMessage(err))
    } finally {
      urlSubscription.remove()
      setLoadingProvider(null)
    }
  }

  return {
    loadingProvider,
    errorMessage,
    signInWithProvider,
  }
}
