import { Image } from 'expo-image'
import { useState } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native'

import type { AuthProviderVisual, AuthTheme } from '@/constants/auth-theme'

interface SocialAuthButtonProps {
  provider: AuthProviderVisual
  theme: AuthTheme
  isLoading: boolean
  disabled: boolean
  onPress: () => void
}

export function SocialAuthButton({
  provider,
  theme,
  isLoading,
  disabled,
  onPress,
}: SocialAuthButtonProps) {
  const [pressed, setPressed] = useState(false)

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={provider.label}
      accessibilityState={{ disabled, busy: isLoading }}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={styles.pressable}
    >
      <View
        style={[
          styles.button,
          {
            height: theme.buttonHeight,
            borderRadius: theme.buttonRadius,
            paddingHorizontal: theme.buttonPaddingHorizontal,
            gap: theme.buttonGap,
            backgroundColor: provider.backgroundColor,
            borderWidth: provider.borderColor ? 1 : 0,
            borderColor: provider.borderColor,
            opacity: pressed ? 0.85 : disabled && !isLoading ? 0.6 : 1,
          },
        ]}
      >
        <View
          style={[
            styles.iconBadge,
            {
              width: theme.buttonBadgeSize,
              height: theme.buttonBadgeSize,
              backgroundColor: provider.badgeBackgroundColor,
            },
          ]}
        >
          <Image
            source={provider.logo}
            style={{ width: provider.logoSize, height: provider.logoSize }}
            contentFit="contain"
          />
        </View>

        <Text
          style={[
            styles.label,
            {
              color: provider.labelColor,
              fontSize: theme.buttonLabelSize,
              lineHeight: theme.buttonLabelLineHeight,
            },
          ]}
          numberOfLines={1}
        >
          {provider.label}
        </Text>

        {isLoading ? (
          <ActivityIndicator size="small" color={provider.spinnerColor} />
        ) : (
          <Image
            source={provider.chevron}
            style={styles.chevron}
            contentFit="contain"
          />
        )}
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  pressable: {
    width: '100%',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    overflow: 'hidden',
  },
  iconBadge: {
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  label: {
    flex: 1,
    fontWeight: '700',
  },
  chevron: {
    width: 12,
    height: 14,
  },
})
