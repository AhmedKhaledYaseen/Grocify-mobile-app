import { Image } from 'expo-image'
import { StyleSheet, useWindowDimensions } from 'react-native'

import type { AppTheme } from '@/constants/app-theme'

interface ScreenBackdropProps {
  theme: AppTheme
}

export function ScreenBackdrop({ theme }: ScreenBackdropProps) {
  const { width, height } = useWindowDimensions()

  return (
    <Image
      source={theme.backdrop}
      style={[styles.backdrop, { width, height }]}
      contentFit="cover"
      pointerEvents="none"
    />
  )
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
})
