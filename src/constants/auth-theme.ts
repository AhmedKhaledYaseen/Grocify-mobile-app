import type { ImageSource } from 'expo-image'

export type AuthProviderId = 'oauth_google' | 'oauth_github' | 'oauth_apple'

export interface AuthProviderVisual {
  id: AuthProviderId
  label: string
  logo: ImageSource
  logoSize: number
  chevron: ImageSource
  backgroundColor: string
  borderColor?: string
  badgeBackgroundColor: string
  labelColor: string
  spinnerColor: string
}

export interface AuthTheme {
  isDark: boolean
  statusBarStyle: 'light' | 'dark'
  screenBg: string
  wordmarkColor: string
  wordmarkSize: number
  wordmarkLineHeight: number
  taglineColor: string
  taglineSize: number
  taglineLineHeight: number
  cardBg: string
  cardBorder: string
  cardRadius: number
  cardAspectRatio: number
  cardHorizontalMargin: number
  illustration: ImageSource
  illustrationCrop: {
    width: `${number}%`
    height: `${number}%`
    left: `${number}%`
    top: `${number}%`
  }
  panelBg: string
  panelRadius: number
  panelPaddingTop: number
  panelPaddingHorizontal: number
  badgeBg: string
  badgePaddingVertical: number
  badgeTextColor: string
  badgeFontSize: number
  introColor: string
  introFontSize: number
  introLineHeight: number
  buttonHeight: number
  buttonRadius: number
  buttonPaddingHorizontal: number
  buttonGap: number
  buttonBadgeSize: number
  buttonLabelSize: number
  buttonLabelLineHeight: number
  legalColor: string
  legalFontSize: number
  errorBg: string
  errorText: string
  providers: AuthProviderVisual[]
}

export const DARK_BG_CIRCLES = {
  left: require('../../assets/images/auth/dark-bg-circle-left.svg') as ImageSource,
  right: require('../../assets/images/auth/dark-bg-circle-right.svg') as ImageSource,
}

const CHEVRON_APPLE = require('../../assets/images/auth/chevron-apple.svg') as ImageSource
const CHEVRON_LIGHT = require('../../assets/images/auth/chevron-light.svg') as ImageSource
const CHEVRON_DARK = require('../../assets/images/auth/chevron-dark.svg') as ImageSource

export const AUTH_THEMES: Record<'light' | 'dark', AuthTheme> = {
  light: {
    isDark: false,
    statusBarStyle: 'dark',
    screenBg: '#009645',
    wordmarkColor: '#fafffc',
    wordmarkSize: 44,
    wordmarkLineHeight: 53,
    taglineColor: '#dbf4e9',
    taglineSize: 15,
    taglineLineHeight: 21,
    cardBg: '#01a159',
    cardBorder: '#15ac68',
    cardRadius: 33,
    cardAspectRatio: 387 / 338,
    cardHorizontalMargin: 20,
    illustration: require('../../assets/images/auth/grocery-illustration-light.png') as ImageSource,
    illustrationCrop: {
      width: '115.5%',
      height: '281.95%',
      left: '-7.49%',
      top: '-41.12%',
    },
    panelBg: '#ffffff',
    panelRadius: 36,
    panelPaddingTop: 22,
    panelPaddingHorizontal: 20,
    badgeBg: '#d7f6e7',
    badgePaddingVertical: 3,
    badgeTextColor: '#005c42',
    badgeFontSize: 11,
    introColor: '#257d55',
    introFontSize: 13,
    introLineHeight: 23,
    buttonHeight: 51,
    buttonRadius: 15,
    buttonPaddingHorizontal: 15,
    buttonGap: 11,
    buttonBadgeSize: 30,
    buttonLabelSize: 16,
    buttonLabelLineHeight: 21,
    legalColor: '#257d55',
    legalFontSize: 13,
    errorBg: '#fee2e2',
    errorText: '#991b1b',
    providers: [
      {
        id: 'oauth_google',
        label: 'Continue with Google',
        logo: require('../../assets/images/auth/google-logo-light.svg') as ImageSource,
        logoSize: 21,
        chevron: CHEVRON_LIGHT,
        backgroundColor: '#ffffff',
        borderColor: '#b0e8d3',
        badgeBackgroundColor: '#ffffff',
        labelColor: '#003b2a',
        spinnerColor: '#005c42',
      },
      {
        id: 'oauth_github',
        label: 'Continue with GitHub',
        logo: require('../../assets/images/auth/github-logo-light.svg') as ImageSource,
        logoSize: 18,
        chevron: CHEVRON_LIGHT,
        backgroundColor: '#ffffff',
        borderColor: '#b0e8d3',
        badgeBackgroundColor: '#ffffff',
        labelColor: '#003b2a',
        spinnerColor: '#005c42',
      },
      {
        id: 'oauth_apple',
        label: 'Continue with Apple',
        logo: require('../../assets/images/auth/apple-logo-light.svg') as ImageSource,
        logoSize: 18,
        chevron: CHEVRON_APPLE,
        backgroundColor: '#013b22',
        badgeBackgroundColor: '#fafffb',
        labelColor: '#f3fff8',
        spinnerColor: '#f3fff8',
      },
    ],
  },
  dark: {
    isDark: true,
    statusBarStyle: 'light',
    screenBg: '#1d3d2f',
    wordmarkColor: '#d8f1e6',
    wordmarkSize: 47,
    wordmarkLineHeight: 56,
    taglineColor: '#aec7bb',
    taglineSize: 16,
    taglineLineHeight: 22,
    cardBg: '#365144',
    cardBorder: '#4a6458',
    cardRadius: 35,
    cardAspectRatio: 413 / 361,
    cardHorizontalMargin: 18,
    illustration: require('../../assets/images/auth/grocery-illustration-dark.png') as ImageSource,
    illustrationCrop: {
      width: '112.11%',
      height: '278.12%',
      left: '-6.54%',
      top: '-40.72%',
    },
    panelBg: '#11281c',
    panelRadius: 34,
    panelPaddingTop: 24,
    panelPaddingHorizontal: 18,
    badgeBg: '#223e31',
    badgePaddingVertical: 4,
    badgeTextColor: '#cde4d9',
    badgeFontSize: 12,
    introColor: '#a9c0b5',
    introFontSize: 14,
    introLineHeight: 24,
    buttonHeight: 55,
    buttonRadius: 16,
    buttonPaddingHorizontal: 16,
    buttonGap: 12,
    buttonBadgeSize: 31,
    buttonLabelSize: 18,
    buttonLabelLineHeight: 23,
    legalColor: '#a9c0b5',
    legalFontSize: 14,
    errorBg: '#3f1d1d',
    errorText: '#fecaca',
    providers: [
      {
        id: 'oauth_google',
        label: 'Continue with Google',
        logo: require('../../assets/images/auth/google-logo-dark.svg') as ImageSource,
        logoSize: 22,
        chevron: CHEVRON_DARK,
        backgroundColor: '#11281c',
        borderColor: '#30493c',
        badgeBackgroundColor: '#fafffb',
        labelColor: '#daf1e6',
        spinnerColor: '#daf1e6',
      },
      {
        id: 'oauth_github',
        label: 'Continue with GitHub',
        logo: require('../../assets/images/auth/github-logo-dark.svg') as ImageSource,
        logoSize: 19,
        chevron: CHEVRON_DARK,
        backgroundColor: '#11281c',
        borderColor: '#30493c',
        badgeBackgroundColor: '#fafffb',
        labelColor: '#daf1e6',
        spinnerColor: '#daf1e6',
      },
      {
        id: 'oauth_apple',
        label: 'Continue with Apple',
        logo: require('../../assets/images/auth/apple-logo-dark.svg') as ImageSource,
        logoSize: 19,
        chevron: CHEVRON_APPLE,
        backgroundColor: '#def3e6',
        badgeBackgroundColor: '#fafffb',
        labelColor: '#13261c',
        spinnerColor: '#13261c',
      },
    ],
  },
}
