import { Image } from 'expo-image'
import { StatusBar } from 'expo-status-bar'
import {
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { SocialAuthButton } from '@/components/auth/SocialAuthButton'
import { AUTH_THEMES, DARK_BG_CIRCLES } from '@/constants/auth-theme'
import { useSocialAuth } from '@/hooks/useSocialAuth'

export default function SignInScreen() {
  const colorScheme = useColorScheme()
  const theme = colorScheme === 'dark' ? AUTH_THEMES.dark : AUTH_THEMES.light
  const insets = useSafeAreaInsets()
  const { loadingProvider, errorMessage, signInWithProvider } = useSocialAuth()

  return (
    <View style={[styles.root, { backgroundColor: theme.screenBg }]}>
      <StatusBar style={theme.statusBarStyle} />

      {theme.isDark ? (
        <>
          <Image
            source={DARK_BG_CIRCLES.left}
            style={[styles.darkCircleLeft, { top: insets.top + 21 }]}
            contentFit="contain"
            pointerEvents="none"
          />
          <Image
            source={DARK_BG_CIRCLES.right}
            style={[styles.darkCircleRight, { top: insets.top + 131 }]}
            contentFit="contain"
            pointerEvents="none"
          />
        </>
      ) : null}

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 11 },
        ]}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand header */}
        <View style={styles.brandHeader}>
          <Text
            style={[
              styles.wordmark,
              {
                color: theme.wordmarkColor,
                fontSize: theme.wordmarkSize,
                lineHeight: theme.wordmarkLineHeight,
              },
            ]}
          >
            GROCIFY
          </Text>
          <Text
            style={[
              styles.tagline,
              {
                color: theme.taglineColor,
                fontSize: theme.taglineSize,
                lineHeight: theme.taglineLineHeight,
              },
            ]}
          >
            Plan smarter. Shop happier.
          </Text>
        </View>

        {/* Grocery artwork card */}
        <View
          style={[
            styles.artworkCardWrapper,
            { paddingHorizontal: theme.cardHorizontalMargin },
          ]}
        >
          <View
            style={[
              styles.artworkCard,
              {
                backgroundColor: theme.cardBg,
                borderColor: theme.cardBorder,
                borderRadius: theme.cardRadius,
                aspectRatio: theme.cardAspectRatio,
              },
            ]}
          >
            <Image
              source={theme.illustration}
              style={[styles.artworkImage, theme.illustrationCrop]}
              contentFit="fill"
            />
          </View>
        </View>

        {/* Sign-in bottom panel */}
        <View
          style={[
            styles.panel,
            {
              backgroundColor: theme.panelBg,
              borderTopLeftRadius: theme.panelRadius,
              borderTopRightRadius: theme.panelRadius,
              paddingTop: theme.panelPaddingTop,
              paddingHorizontal: theme.panelPaddingHorizontal,
              paddingBottom: Math.max(insets.bottom + 24, 32),
            },
          ]}
        >
          <View
            style={[
              styles.welcomeBadge,
              {
                backgroundColor: theme.badgeBg,
                paddingVertical: theme.badgePaddingVertical,
              },
            ]}
          >
            <Text
              style={[
                styles.welcomeBadgeText,
                {
                  color: theme.badgeTextColor,
                  fontSize: theme.badgeFontSize,
                },
              ]}
            >
              WELCOME BACK
            </Text>
          </View>

          <Text
            style={[
              styles.introText,
              {
                color: theme.introColor,
                fontSize: theme.introFontSize,
                lineHeight: theme.introLineHeight,
              },
            ]}
          >
            Choose a social provider and jump right into your personalized
            grocery experience.
          </Text>

          {errorMessage ? (
            <View
              style={[
                styles.errorBanner,
                { backgroundColor: theme.errorBg },
              ]}
            >
              <Text style={[styles.errorText, { color: theme.errorText }]}>
                {errorMessage}
              </Text>
            </View>
          ) : null}

          <View style={styles.socialOptions}>
            {theme.providers.map((provider) => (
              <SocialAuthButton
                key={provider.id}
                provider={provider}
                theme={theme}
                isLoading={loadingProvider === provider.id}
                disabled={loadingProvider !== null}
                onPress={() => signInWithProvider(provider.id)}
              />
            ))}
          </View>

          <Text
            style={[
              styles.legalText,
              {
                color: theme.legalColor,
                fontSize: theme.legalFontSize,
              },
            ]}
          >
            By continuing, you agree to our Terms and Privacy Policy.
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  darkCircleLeft: {
    position: 'absolute',
    left: -83,
    width: 234,
    height: 237,
  },
  darkCircleRight: {
    position: 'absolute',
    right: -118,
    width: 331,
    height: 293,
  },
  scrollContent: {
    flexGrow: 1,
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 22,
  },
  wordmark: {
    fontWeight: '700',
  },
  tagline: {
    fontWeight: '400',
  },
  artworkCardWrapper: {
    width: '100%',
    marginBottom: 29,
  },
  artworkCard: {
    width: '100%',
    borderWidth: 1,
    overflow: 'hidden',
  },
  artworkImage: {
    position: 'absolute',
  },
  panel: {
    flex: 1,
    alignItems: 'center',
  },
  welcomeBadge: {
    borderRadius: 99,
    paddingHorizontal: 11,
    marginBottom: 7,
  },
  welcomeBadgeText: {
    fontWeight: '700',
    lineHeight: 15,
    letterSpacing: 1.1,
  },
  introText: {
    fontWeight: '400',
    textAlign: 'center',
    paddingHorizontal: 4,
    marginBottom: 22,
  },
  errorBanner: {
    width: '100%',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 14,
  },
  errorText: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  socialOptions: {
    width: '100%',
    gap: 11,
  },
  legalText: {
    fontWeight: '400',
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 22,
  },
})
