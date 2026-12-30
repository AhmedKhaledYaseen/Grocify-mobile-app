import type { ImageSource } from 'expo-image'

import type { GroceryCategory, GroceryPriority } from '@/types/grocery'

export const CATEGORY_BAR_COLORS: Record<string, string> = {
  Dairy: '#8ec5ff',
  Produce: '#74c69d',
  Snacks: '#fa9bb7',
  Pantry: '#b49aff',
  Bakery: '#f9bb80',
}

export interface PriorityBadgeColors {
  bg: string
  text: string
}

export interface AppTheme {
  isDark: boolean
  statusBarStyle: 'light' | 'dark'
  screenBg: string
  backdrop: ImageSource

  // Tab bar
  tabBarBg: string
  tabBarBorder: string
  tabBarBorderWidth: number
  tabActivePillBg: string
  tabActiveText: string
  tabInactiveText: string
  tabIcons: {
    list: { active: ImageSource; inactive: ImageSource }
    planner: { active: ImageSource; inactive: ImageSource }
    insights: { active: ImageSource; inactive: ImageSource }
  }

  // List screen
  heroBg: string
  heroEyebrow: string
  heroTitle: string
  heroSubtitle: string
  heroTrackBg: string
  heroFillBg: string
  sectionTitle: string
  sectionCount: string
  cardBg: string
  cardBorder: string
  itemTitle: string
  categoryChipBg: string
  categoryChipText: string
  stepperBtnBg: string
  stepperBtnBorder: string
  deleteBtnBg: string
  completedCheckBg: string
  completedCheckIcon: string
  priorityBadges: Record<GroceryPriority, PriorityBadgeColors>
  listIcons: {
    checkUnchecked: ImageSource
    minus: ImageSource
    plus: ImageSource
    trash: ImageSource
  }

  // Planner screen
  plannerOverviewBg: string
  plannerOverviewBorder: string
  plannerEyebrow: string
  plannerTitle: string
  plannerSubtitle: string
  plannerMetricBg: string
  plannerMetricBorder: string
  plannerWandBg: string
  plannerCollage: ImageSource
  plannerCollageAspectRatio: number
  plannerCollageCrop: {
    width: `${number}%`
    height: `${number}%`
    left: `${number}%`
    top: `${number}%`
  }
  formCardBg: string
  formCardBorder: string
  formLabel: string
  formMutedLabel: string
  inputBg: string
  inputBorder: string
  inputText: string
  inputPlaceholder: string
  chipActiveBg: string
  chipActiveText: string
  chipInactiveBg: string
  chipInactiveText: string
  priorityInactiveBg: string
  priorityActiveBg: string
  plannerIcons: {
    magicWand: ImageSource
    shoppingBag: ImageSource
    numberSign: ImageSource
    categories: Record<GroceryCategory, ImageSource>
    priorities: Record<GroceryPriority, ImageSource>
  }

  // Insights screen
  insightsCardBg: string
  insightsCardBorder: string
  insightsTitle: string
  insightsMetricValue: string
  insightsMuted: string
  avatarBg: string
  signOutBtnBg: string
  kpiBadgeBg: string
  completionPctText: string
  barTrackBg: string
  completionFillBg: string
  actionBadgeBg: string
  actionBadgeText: string
  primaryCtaBg: string
  primaryCtaText: string
  insightsIcons: {
    signOut: ImageSource
    pendingClock: ImageSource
    completedCheck: ImageSource
    totalLayers: ImageSource
  }

  // Feedback
  errorBg: string
  errorText: string
}

export const APP_THEMES: Record<'light' | 'dark', AppTheme> = {
  light: {
    isDark: false,
    statusBarStyle: 'dark',
    screenBg: '#f4fbf5',
    backdrop: require('../../assets/images/app/backdrop-light.svg') as ImageSource,

    tabBarBg: '#f9fffacf',
    tabBarBorder: '#ffffffb3',
    tabBarBorderWidth: 2,
    tabActivePillBg: '#e0eae3eb',
    tabActiveText: '#078c43',
    tabInactiveText: '#081810',
    tabIcons: {
      list: {
        active: require('../../assets/images/app/tab-list-active-light.svg') as ImageSource,
        inactive: require('../../assets/images/app/tab-list-inactive-light.svg') as ImageSource,
      },
      planner: {
        active: require('../../assets/images/app/tab-planner-active-light.svg') as ImageSource,
        inactive: require('../../assets/images/app/tab-planner-inactive-light.svg') as ImageSource,
      },
      insights: {
        active: require('../../assets/images/app/tab-insights-active-light.svg') as ImageSource,
        inactive: require('../../assets/images/app/tab-insights-inactive-light.svg') as ImageSource,
      },
    },

    heroBg: '#168f45',
    heroEyebrow: '#c8efd5',
    heroTitle: '#ffffff',
    heroSubtitle: '#c8efd5',
    heroTrackBg: '#89c8a1',
    heroFillBg: '#dbf7e8',
    sectionTitle: '#54806b',
    sectionCount: '#668675',
    cardBg: '#ffffff',
    cardBorder: '#ccefe0',
    itemTitle: '#18382d',
    categoryChipBg: '#dbf5e8',
    categoryChipText: '#3c6f55',
    stepperBtnBg: '#e9f8ee',
    stepperBtnBorder: '#ccedda',
    deleteBtnBg: '#fff2f2',
    completedCheckBg: '#168f45',
    completedCheckIcon: '#ffffff',
    priorityBadges: {
      high: { bg: '#ffdbd7', text: '#d9392b' },
      medium: { bg: '#fef3c7', text: '#b45309' },
      low: { bg: '#d3f7e5', text: '#12764b' },
    },
    listIcons: {
      checkUnchecked: require('../../assets/images/app/check-unchecked-light.svg') as ImageSource,
      minus: require('../../assets/images/app/minus-light.svg') as ImageSource,
      plus: require('../../assets/images/app/plus-light.svg') as ImageSource,
      trash: require('../../assets/images/app/trash-light.svg') as ImageSource,
    },

    plannerOverviewBg: '#fdfffeb8',
    plannerOverviewBorder: '#bfe7d4',
    plannerEyebrow: '#307859',
    plannerTitle: '#16372a',
    plannerSubtitle: '#367752',
    plannerMetricBg: '#f8fcfaa6',
    plannerMetricBorder: '#bce5d2',
    plannerWandBg: '#128f4c',
    plannerCollage: require('../../assets/images/app/planner-collage-light.png') as ImageSource,
    plannerCollageAspectRatio: 399.186 / 197.104,
    plannerCollageCrop: {
      width: '115.21%',
      height: '493.43%',
      left: '-7.48%',
      top: '-170.2%',
    },
    formCardBg: '#ffffff',
    formCardBorder: '#bfe7d4',
    formLabel: '#16372a',
    formMutedLabel: '#367752',
    inputBg: '#e7f7ed',
    inputBorder: '#bce5d2',
    inputText: '#16372a',
    inputPlaceholder: '#91a79a',
    chipActiveBg: '#128f4c',
    chipActiveText: '#ffffff',
    chipInactiveBg: '#d9f5e5',
    chipInactiveText: '#185841',
    priorityInactiveBg: '#d9f5e58c',
    priorityActiveBg: '#128f4c',
    plannerIcons: {
      magicWand: require('../../assets/images/app/magic-wand-light.svg') as ImageSource,
      shoppingBag: require('../../assets/images/app/shopping-bag-light.svg') as ImageSource,
      numberSign: require('../../assets/images/app/number-sign-light.svg') as ImageSource,
      categories: {
        Produce: require('../../assets/images/app/cat-produce-light.svg') as ImageSource,
        Dairy: require('../../assets/images/app/cat-dairy-light.svg') as ImageSource,
        Bakery: require('../../assets/images/app/cat-bakery-light.svg') as ImageSource,
        Pantry: require('../../assets/images/app/cat-pantry-light.svg') as ImageSource,
        Snacks: require('../../assets/images/app/cat-snacks-light.svg') as ImageSource,
      },
      priorities: {
        low: require('../../assets/images/app/priority-low-light.svg') as ImageSource,
        medium: require('../../assets/images/app/priority-medium-light.svg') as ImageSource,
        high: require('../../assets/images/app/priority-high-light.svg') as ImageSource,
      },
    },

    insightsCardBg: '#ffffff',
    insightsCardBorder: '#bcead5',
    insightsTitle: '#123326',
    insightsMetricValue: '#12372a',
    insightsMuted: '#4b7968',
    avatarBg: '#00579b',
    signOutBtnBg: '#fff0ee',
    kpiBadgeBg: '#d6f6e5',
    completionPctText: '#14934e',
    barTrackBg: '#d9f5e5',
    completionFillBg: '#19c85e',
    actionBadgeBg: '#ffddd6',
    actionBadgeText: '#b63623',
    primaryCtaBg: '#14934e',
    primaryCtaText: '#ffffff',
    insightsIcons: {
      signOut: require('../../assets/images/app/sign-out-light.svg') as ImageSource,
      pendingClock: require('../../assets/images/app/pending-clock-light.svg') as ImageSource,
      completedCheck: require('../../assets/images/app/completed-check-light.svg') as ImageSource,
      totalLayers: require('../../assets/images/app/total-layers-light.svg') as ImageSource,
    },

    errorBg: '#fee2e2',
    errorText: '#991b1b',
  },
  dark: {
    isDark: true,
    statusBarStyle: 'light',
    screenBg: '#101f17',
    backdrop: require('../../assets/images/app/backdrop-dark.svg') as ImageSource,

    tabBarBg: '#152a20e6',
    tabBarBorder: '#274137b3',
    tabBarBorderWidth: 1,
    tabActivePillBg: '#364b41eb',
    tabActiveText: '#41f886',
    tabInactiveText: '#e9f8ef',
    tabIcons: {
      list: {
        active: require('../../assets/images/app/tab-list-active-dark.svg') as ImageSource,
        inactive: require('../../assets/images/app/tab-list-inactive-dark.svg') as ImageSource,
      },
      planner: {
        active: require('../../assets/images/app/tab-planner-active-dark.svg') as ImageSource,
        inactive: require('../../assets/images/app/tab-planner-inactive-dark.svg') as ImageSource,
      },
      insights: {
        active: require('../../assets/images/app/tab-insights-active-dark.svg') as ImageSource,
        inactive: require('../../assets/images/app/tab-insights-inactive-dark.svg') as ImageSource,
      },
    },

    heroBg: '#38d670',
    heroEyebrow: '#255038',
    heroTitle: '#0f2218',
    heroSubtitle: '#255038',
    heroTrackBg: '#a0eabc',
    heroFillBg: '#273c30',
    sectionTitle: '#9cb6a9',
    sectionCount: '#9ab2a6',
    cardBg: '#16271d',
    cardBorder: '#2d4237',
    itemTitle: '#d8e8e0',
    categoryChipBg: '#263c33',
    categoryChipText: '#bdd1c7',
    stepperBtnBg: '#1f3026',
    stepperBtnBorder: '#34473d',
    deleteBtnBg: '#401913',
    completedCheckBg: '#38d670',
    completedCheckIcon: '#0f2218',
    priorityBadges: {
      high: { bg: '#582f2d', text: '#edb8b5' },
      medium: { bg: '#4a3b1f', text: '#f5d08a' },
      low: { bg: '#244b37', text: '#a9dabb' },
    },
    listIcons: {
      checkUnchecked: require('../../assets/images/app/check-unchecked-dark.svg') as ImageSource,
      minus: require('../../assets/images/app/minus-dark.svg') as ImageSource,
      plus: require('../../assets/images/app/plus-dark.svg') as ImageSource,
      trash: require('../../assets/images/app/trash-dark.svg') as ImageSource,
    },

    plannerOverviewBg: '#15271e91',
    plannerOverviewBorder: '#34483d',
    plannerEyebrow: '#acbfb4',
    plannerTitle: '#e1f2e9',
    plannerSubtitle: '#a6baae',
    plannerMetricBg: '#12211aed',
    plannerMetricBorder: '#3c5145',
    plannerWandBg: '#32d973',
    plannerCollage: require('../../assets/images/app/planner-collage-dark.png') as ImageSource,
    plannerCollageAspectRatio: 397.615 / 197.798,
    plannerCollageCrop: {
      width: '115.23%',
      height: '493.88%',
      left: '-7.36%',
      top: '-173.98%',
    },
    formCardBg: '#15261d',
    formCardBorder: '#34483d',
    formLabel: '#e1f2e9',
    formMutedLabel: '#a6baae',
    inputBg: '#213128',
    inputBorder: '#3c5145',
    inputText: '#e1f2e9',
    inputPlaceholder: '#93a59a',
    chipActiveBg: '#32d973',
    chipActiveText: '#143222',
    chipInactiveBg: '#283c31',
    chipInactiveText: '#cadfd2',
    priorityInactiveBg: '#283c318c',
    priorityActiveBg: '#32d973',
    plannerIcons: {
      magicWand: require('../../assets/images/app/magic-wand-dark.svg') as ImageSource,
      shoppingBag: require('../../assets/images/app/shopping-bag-dark.svg') as ImageSource,
      numberSign: require('../../assets/images/app/number-sign-dark.svg') as ImageSource,
      categories: {
        Produce: require('../../assets/images/app/cat-produce-dark.svg') as ImageSource,
        Dairy: require('../../assets/images/app/cat-dairy-dark.svg') as ImageSource,
        Bakery: require('../../assets/images/app/cat-bakery-dark.svg') as ImageSource,
        Pantry: require('../../assets/images/app/cat-pantry-dark.svg') as ImageSource,
        Snacks: require('../../assets/images/app/cat-snacks-dark.svg') as ImageSource,
      },
      priorities: {
        low: require('../../assets/images/app/priority-low-dark.svg') as ImageSource,
        medium: require('../../assets/images/app/priority-medium-dark.svg') as ImageSource,
        high: require('../../assets/images/app/priority-high-dark.svg') as ImageSource,
      },
    },

    insightsCardBg: '#16271d',
    insightsCardBorder: '#304539',
    insightsTitle: '#d4e8de',
    insightsMetricValue: '#e1f2eb',
    insightsMuted: '#9bafa5',
    avatarBg: '#00579b',
    signOutBtnBg: '#441e19',
    kpiBadgeBg: '#284034',
    completionPctText: '#42e585',
    barTrackBg: '#293d32',
    completionFillBg: '#3ce17f',
    actionBadgeBg: '#542e29',
    actionBadgeText: '#f4bab9',
    primaryCtaBg: '#39dc75',
    primaryCtaText: '#0f291b',
    insightsIcons: {
      signOut: require('../../assets/images/app/sign-out-dark.svg') as ImageSource,
      pendingClock: require('../../assets/images/app/pending-clock-dark.svg') as ImageSource,
      completedCheck: require('../../assets/images/app/completed-check-dark.svg') as ImageSource,
      totalLayers: require('../../assets/images/app/total-layers-dark.svg') as ImageSource,
    },

    errorBg: '#3f1d1d',
    errorText: '#fecaca',
  },
}
