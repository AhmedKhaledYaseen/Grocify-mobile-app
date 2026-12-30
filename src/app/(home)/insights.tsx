import { useClerk, useUser } from '@clerk/expo'
import { Image } from 'expo-image'
import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { ScreenBackdrop } from '@/components/layout/ScreenBackdrop'
import { APP_THEMES, CATEGORY_BAR_COLORS } from '@/constants/app-theme'
import { useGrocery } from '@/contexts/GroceryContext'

export default function InsightsScreen() {
  const colorScheme = useColorScheme()
  const theme = colorScheme === 'dark' ? APP_THEMES.dark : APP_THEMES.light
  const insets = useSafeAreaInsets()

  const { user } = useUser()
  const { signOut } = useClerk()
  const [isSigningOut, setIsSigningOut] = useState(false)

  const {
    pendingCount,
    completedCount,
    totalCount,
    completionRate,
    categoryStats,
    activeCategoryGroups,
    highPriorityRemaining,
    isRefreshing,
    isClearingCompleted,
    refresh,
    clearCompleted,
  } = useGrocery()

  const email = user?.primaryEmailAddress?.emailAddress ?? ''
  const displayName =
    user?.fullName?.trim() ||
    user?.firstName?.trim() ||
    (email ? email.split('@')[0] : 'Grocify Member')
  const initial = (displayName[0] || 'G').toUpperCase()

  const handleSignOut = async () => {
    if (isSigningOut) return
    setIsSigningOut(true)
    try {
      await signOut()
    } catch (err) {
      console.log('[Insights] Sign out failed:', err)
      setIsSigningOut(false)
    }
  }

  return (
    <View style={[styles.root, { backgroundColor: theme.screenBg }]}>
      <StatusBar style={theme.statusBarStyle} />
      <ScreenBackdrop theme={theme} />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 24,
            paddingBottom: Math.max(insets.bottom + 112, 128),
          },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={theme.primaryCtaBg}
          />
        }
      >
        {/* Signed-in account card */}
        <View
          style={[
            styles.accountCard,
            {
              backgroundColor: theme.insightsCardBg,
              borderColor: theme.insightsCardBorder,
            },
          ]}
        >
          <View
            style={[
              styles.avatarFallback,
              { backgroundColor: theme.avatarBg },
            ]}
          >
            <Text style={styles.avatarInitial}>{initial}</Text>
            {user?.hasImage && user.imageUrl ? (
              <Image
                source={{ uri: user.imageUrl }}
                style={styles.avatarImage}
                contentFit="cover"
              />
            ) : null}
          </View>

          <View style={styles.accountText}>
            <Text style={[styles.signedInEyebrow, { color: theme.insightsMuted }]}>
              SIGNED IN AS
            </Text>
            <Text
              style={[styles.accountName, { color: theme.insightsTitle }]}
              numberOfLines={1}
            >
              {displayName}
            </Text>
            {email ? (
              <Text
                style={[styles.accountEmail, { color: theme.insightsMuted }]}
                numberOfLines={1}
              >
                {email}
              </Text>
            ) : null}
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Sign out"
            disabled={isSigningOut}
            onPress={handleSignOut}
          >
            <View
              style={[
                styles.signOutButton,
                {
                  backgroundColor: theme.signOutBtnBg,
                  opacity: isSigningOut ? 0.6 : 1,
                },
              ]}
            >
              {isSigningOut ? (
                <ActivityIndicator size="small" color={theme.actionBadgeText} />
              ) : (
                <Image
                  source={theme.insightsIcons.signOut}
                  style={styles.signOutIcon}
                  contentFit="contain"
                />
              )}
            </View>
          </Pressable>
        </View>

        {/* Overview KPI metrics */}
        <View style={styles.kpiRow}>
          <View
            style={[
              styles.kpiCard,
              {
                backgroundColor: theme.insightsCardBg,
                borderColor: theme.insightsCardBorder,
              },
            ]}
          >
            <View
              style={[styles.kpiIconBadge, { backgroundColor: theme.kpiBadgeBg }]}
            >
              <Image
                source={theme.insightsIcons.pendingClock}
                style={styles.kpiIcon}
                contentFit="contain"
              />
            </View>
            <Text style={[styles.kpiLabel, { color: theme.insightsMuted }]}>
              PENDING
            </Text>
            <Text style={[styles.kpiValue, { color: theme.insightsMetricValue }]}>
              {pendingCount}
            </Text>
          </View>

          <View
            style={[
              styles.kpiCard,
              {
                backgroundColor: theme.insightsCardBg,
                borderColor: theme.insightsCardBorder,
              },
            ]}
          >
            <View
              style={[styles.kpiIconBadge, { backgroundColor: theme.kpiBadgeBg }]}
            >
              <Image
                source={theme.insightsIcons.completedCheck}
                style={styles.kpiIcon}
                contentFit="contain"
              />
            </View>
            <Text style={[styles.kpiLabel, { color: theme.insightsMuted }]}>
              COMPLETED
            </Text>
            <Text style={[styles.kpiValue, { color: theme.insightsMetricValue }]}>
              {completedCount}
            </Text>
          </View>

          <View
            style={[
              styles.kpiCard,
              {
                backgroundColor: theme.insightsCardBg,
                borderColor: theme.insightsCardBorder,
              },
            ]}
          >
            <View
              style={[styles.kpiIconBadge, { backgroundColor: theme.kpiBadgeBg }]}
            >
              <Image
                source={theme.insightsIcons.totalLayers}
                style={styles.kpiIcon}
                contentFit="contain"
              />
            </View>
            <Text style={[styles.kpiLabel, { color: theme.insightsMuted }]}>
              TOTAL
            </Text>
            <Text style={[styles.kpiValue, { color: theme.insightsMetricValue }]}>
              {totalCount}
            </Text>
          </View>
        </View>

        {/* Completion rate card */}
        <View
          style={[
            styles.rateCard,
            {
              backgroundColor: theme.insightsCardBg,
              borderColor: theme.insightsCardBorder,
            },
          ]}
        >
          <View style={styles.cardHeaderRow}>
            <Text style={[styles.cardTitle, { color: theme.insightsTitle }]}>
              Completion rate
            </Text>
            <Text
              style={[styles.completionPct, { color: theme.completionPctText }]}
            >
              {completionRate}%
            </Text>
          </View>

          <View
            style={[styles.rateTrack, { backgroundColor: theme.barTrackBg }]}
          >
            <View
              style={[
                styles.rateFill,
                {
                  backgroundColor: theme.completionFillBg,
                  width: `${completionRate}%`,
                },
              ]}
            />
          </View>
        </View>

        {/* Items by category card */}
        <View
          style={[
            styles.categoryCard,
            {
              backgroundColor: theme.insightsCardBg,
              borderColor: theme.insightsCardBorder,
            },
          ]}
        >
          <View style={styles.cardHeaderRow}>
            <Text style={[styles.cardTitle, { color: theme.insightsTitle }]}>
              Items by category
            </Text>
            <Text style={[styles.groupsLabel, { color: theme.insightsMuted }]}>
              {activeCategoryGroups} {activeCategoryGroups === 1 ? 'GROUP' : 'GROUPS'}
            </Text>
          </View>

          <View style={styles.categoryBars}>
            {categoryStats.map((entry) => {
              const barPct =
                totalCount > 0 ? Math.round((entry.count / totalCount) * 100) : 0
              const fillColor =
                CATEGORY_BAR_COLORS[entry.category] ?? theme.completionFillBg

              return (
                <View key={entry.category} style={styles.categoryRow}>
                  <View style={styles.categoryRowTop}>
                    <Text
                      style={[
                        styles.categoryName,
                        { color: theme.insightsTitle },
                      ]}
                    >
                      {entry.category}
                    </Text>
                    <Text
                      style={[
                        styles.categoryCount,
                        { color: theme.insightsMuted },
                      ]}
                    >
                      {entry.count}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.categoryTrack,
                      { backgroundColor: theme.barTrackBg },
                    ]}
                  >
                    <View
                      style={[
                        styles.categoryFill,
                        {
                          backgroundColor: fillColor,
                          width: `${barPct}%`,
                        },
                      ]}
                    />
                  </View>
                </View>
              )
            })}
          </View>
        </View>

        {/* High priority remaining card */}
        <View
          style={[
            styles.priorityCard,
            {
              backgroundColor: theme.insightsCardBg,
              borderColor: theme.insightsCardBorder,
            },
          ]}
        >
          <View style={styles.cardHeaderRow}>
            <Text style={[styles.cardTitle, { color: theme.insightsTitle }]}>
              High priority remaining
            </Text>
            <View
              style={[
                styles.actionBadge,
                { backgroundColor: theme.actionBadgeBg },
              ]}
            >
              <Text
                style={[
                  styles.actionBadgeText,
                  { color: theme.actionBadgeText },
                ]}
              >
                ACTION
              </Text>
            </View>
          </View>

          <Text
            style={[
              styles.priorityValue,
              { color: theme.insightsMetricValue },
            ]}
          >
            {highPriorityRemaining}
          </Text>

          <Text style={[styles.priorityHint, { color: theme.insightsMuted }]}>
            Handle these first for a smoother trip.
          </Text>
        </View>

        {/* Clear completed items CTA */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear completed items"
          disabled={completedCount === 0 || isClearingCompleted}
          onPress={clearCompleted}
          style={styles.ctaPressable}
        >
          <View
            style={[
              styles.ctaButton,
              {
                backgroundColor: theme.primaryCtaBg,
                opacity:
                  completedCount === 0 || isClearingCompleted ? 0.55 : 1,
              },
            ]}
          >
            {isClearingCompleted ? (
              <ActivityIndicator size="small" color={theme.primaryCtaText} />
            ) : (
              <Text style={[styles.ctaText, { color: theme.primaryCtaText }]}>
                Clear completed items
              </Text>
            )}
          </View>
        </Pressable>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 14,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 16,
    borderRadius: 21,
    borderWidth: 1,
  },
  avatarImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: 14,
  },
  avatarFallback: {
    width: 49,
    height: 49,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarInitial: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: '500',
    lineHeight: 30,
  },
  accountText: {
    flex: 1,
    gap: 3,
  },
  signedInEyebrow: {
    fontSize: 10,
    fontWeight: '400',
    lineHeight: 13,
    letterSpacing: 1.35,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 20,
  },
  accountEmail: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 15,
  },
  signOutButton: {
    width: 31,
    height: 31,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutIcon: {
    width: 16,
    height: 16,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 7,
  },
  kpiCard: {
    flex: 1,
    minHeight: 117,
    borderRadius: 21,
    borderWidth: 1,
    padding: 13,
    justifyContent: 'space-between',
  },
  kpiIconBadge: {
    width: 29,
    height: 29,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kpiIcon: {
    width: 21,
    height: 21,
  },
  kpiLabel: {
    fontSize: 10,
    fontWeight: '400',
    lineHeight: 14,
    letterSpacing: 1.25,
    marginTop: 8,
  },
  kpiValue: {
    fontSize: 25,
    fontWeight: '700',
    lineHeight: 31,
  },
  rateCard: {
    borderRadius: 21,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 15,
  },
  completionPct: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 15,
  },
  rateTrack: {
    height: 11,
    borderRadius: 6,
    width: '100%',
    overflow: 'hidden',
  },
  rateFill: {
    height: 11,
    borderRadius: 6,
  },
  categoryCard: {
    borderRadius: 21,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  groupsLabel: {
    fontSize: 10,
    fontWeight: '400',
    lineHeight: 13,
    letterSpacing: 1.25,
  },
  categoryBars: {
    gap: 11,
  },
  categoryRow: {
    gap: 6,
  },
  categoryRowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 15,
  },
  categoryCount: {
    fontSize: 11,
    fontWeight: '400',
    lineHeight: 14,
  },
  categoryTrack: {
    height: 7,
    borderRadius: 4,
    width: '100%',
    overflow: 'hidden',
  },
  categoryFill: {
    height: 7,
    borderRadius: 4,
  },
  priorityCard: {
    borderRadius: 21,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  actionBadge: {
    height: 21,
    paddingHorizontal: 11,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    lineHeight: 13,
    letterSpacing: 0.3,
  },
  priorityValue: {
    fontSize: 25,
    fontWeight: '700',
    lineHeight: 31,
  },
  priorityHint: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },
  ctaPressable: {
    width: '100%',
  },
  ctaButton: {
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 18,
  },
})
