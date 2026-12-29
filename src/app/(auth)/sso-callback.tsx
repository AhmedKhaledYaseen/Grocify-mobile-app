import { useAuth } from '@clerk/expo'
import { Redirect, useRouter } from 'expo-router'
import { useEffect } from 'react'
import { ActivityIndicator, StyleSheet, useColorScheme, View } from 'react-native'

import { AUTH_THEMES } from '@/constants/auth-theme'

export default function SSOCallbackScreen() {
  const { isSignedIn, isLoaded } = useAuth()
  const router = useRouter()
  const colorScheme = useColorScheme()
  const theme = colorScheme === 'dark' ? AUTH_THEMES.dark : AUTH_THEMES.light

  useEffect(() => {
    if (!isLoaded || isSignedIn) return

    const timer = setTimeout(() => {
      router.replace('/(auth)/sign-in')
    }, 4000)

    return () => clearTimeout(timer)
  }, [isLoaded, isSignedIn, router])

  if (isSignedIn) {
    return <Redirect href="/(home)" />
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.screenBg }]}>
      <ActivityIndicator size="large" color={theme.wordmarkColor} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
