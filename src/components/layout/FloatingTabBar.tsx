import type { Tabs } from 'expo-router'
import { Image } from 'expo-image'
import type { ComponentProps } from 'react'
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native'

import { APP_THEMES } from '@/constants/app-theme'

type TabRouteKey = 'index' | 'planner' | 'insights'

const TAB_META: Record<
  TabRouteKey,
  { label: string; iconKey: 'list' | 'planner' | 'insights'; iconWidth: number }
> = {
  index: { label: 'List', iconKey: 'list', iconWidth: 25 },
  planner: { label: 'Planner', iconKey: 'planner', iconWidth: 25 },
  insights: { label: 'Insights', iconKey: 'insights', iconWidth: 29 },
}

type FloatingTabBarProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>['tabBar']>
>[0]

export function FloatingTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: FloatingTabBarProps) {
  const colorScheme = useColorScheme()
  const theme = colorScheme === 'dark' ? APP_THEMES.dark : APP_THEMES.light

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        { paddingBottom: Math.max(insets.bottom + 12, 20) },
      ]}
    >
      <View
        style={[
          styles.pill,
          {
            backgroundColor: theme.tabBarBg,
            borderColor: theme.tabBarBorder,
            borderWidth: theme.tabBarBorderWidth,
          },
          Platform.OS === 'ios' ? styles.iosShadow : styles.androidShadow,
        ]}
      >
        {state.routes.map((route, index) => {
          const meta = TAB_META[route.name as TabRouteKey]
          if (!meta) return null

          const isFocused = state.index === index
          const { options } = descriptors[route.key]
          const iconSet = theme.tabIcons[meta.iconKey]
          const iconSource = isFocused ? iconSet.active : iconSet.inactive

          const handlePress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            })

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key)
            }
          }

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? meta.label}
              onPress={handlePress}
              style={styles.tabPressable}
            >
              <View
                style={[
                  styles.tabItem,
                  isFocused ? { backgroundColor: theme.tabActivePillBg } : null,
                ]}
              >
                <Image
                  source={iconSource}
                  style={{ width: meta.iconWidth, height: 25 }}
                  contentFit="contain"
                />
                <Text
                  style={[
                    styles.tabLabel,
                    {
                      color: isFocused
                        ? theme.tabActiveText
                        : theme.tabInactiveText,
                      fontWeight: isFocused ? '600' : '400',
                    },
                  ]}
                  numberOfLines={1}
                >
                  {meta.label}
                </Text>
              </View>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 62,
    borderRadius: 31,
    padding: 4,
    width: 274,
  },
  iosShadow: {
    shadowColor: '#1a4026',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 13,
  },
  androidShadow: {
    elevation: 8,
  },
  tabPressable: {
    flex: 1,
    height: 54,
    borderRadius: 27,
    overflow: 'hidden',
  },
  tabItem: {
    flex: 1,
    height: 54,
    borderRadius: 27,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  tabLabel: {
    fontSize: 10,
    lineHeight: 12,
  },
})
