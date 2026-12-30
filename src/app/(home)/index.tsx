import { StatusBar } from 'expo-status-bar'
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { GroceryItemCard } from '@/components/grocery/GroceryItemCard'
import { ScreenBackdrop } from '@/components/layout/ScreenBackdrop'
import { APP_THEMES } from '@/constants/app-theme'
import { useGrocery } from '@/contexts/GroceryContext'

export default function ListScreen() {
  const colorScheme = useColorScheme()
  const theme = colorScheme === 'dark' ? APP_THEMES.dark : APP_THEMES.light
  const insets = useSafeAreaInsets()

  const {
    pendingItems,
    completedItems,
    pendingCount,
    completedCount,
    completionRate,
    isLoading,
    isRefreshing,
    error,
    refresh,
    togglePurchased,
    updateQuantity,
    deleteItem,
  } = useGrocery()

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
            tintColor={theme.heroBg}
          />
        }
      >
        {/* Grocery board summary card */}
        <View style={[styles.heroCard, { backgroundColor: theme.heroBg }]}>
          <View style={styles.heroCopy}>
            <Text style={[styles.heroEyebrow, { color: theme.heroEyebrow }]}>
              TODAY
            </Text>
            <Text style={[styles.heroTitle, { color: theme.heroTitle }]}>
              Your Grocery Board
            </Text>
            <Text style={[styles.heroSubtitle, { color: theme.heroSubtitle }]}>
              {pendingCount} pending · {completedCount} completed
            </Text>
          </View>

          <View
            style={[
              styles.progressTrack,
              { backgroundColor: theme.heroTrackBg },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: theme.heroFillBg,
                  width: `${Math.max(completionRate, 0)}%`,
                },
              ]}
            />
          </View>
        </View>

        {error ? (
          <View style={[styles.errorBanner, { backgroundColor: theme.errorBg }]}>
            <Text style={[styles.errorText, { color: theme.errorText }]}>
              {error}
            </Text>
          </View>
        ) : null}

        {/* Active shopping items section */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>
            SHOPPING ITEMS
          </Text>
          <Text style={[styles.sectionCount, { color: theme.sectionCount }]}>
            {pendingCount} active
          </Text>
        </View>

        {isLoading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator size="large" color={theme.heroBg} />
          </View>
        ) : pendingItems.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              {
                backgroundColor: theme.cardBg,
                borderColor: theme.cardBorder,
              },
            ]}
          >
            <Text style={[styles.emptyTitle, { color: theme.itemTitle }]}>
              All caught up!
            </Text>
            <Text style={[styles.emptySubtitle, { color: theme.sectionCount }]}>
              Head to Planner to add items for your next grocery run.
            </Text>
          </View>
        ) : (
          <View style={styles.itemsList}>
            {pendingItems.map((item) => (
              <GroceryItemCard
                key={item.id}
                item={item}
                theme={theme}
                onTogglePurchased={togglePurchased}
                onUpdateQuantity={updateQuantity}
                onDelete={deleteItem}
              />
            ))}
          </View>
        )}

        {/* Completed items section */}
        {completedItems.length > 0 ? (
          <>
            <View style={[styles.sectionHeader, styles.completedHeader]}>
              <Text style={[styles.sectionTitle, { color: theme.sectionTitle }]}>
                COMPLETED
              </Text>
              <Text style={[styles.sectionCount, { color: theme.sectionCount }]}>
                {completedCount} done
              </Text>
            </View>

            <View style={styles.itemsList}>
              {completedItems.map((item) => (
                <GroceryItemCard
                  key={item.id}
                  item={item}
                  theme={theme}
                  onTogglePurchased={togglePurchased}
                  onUpdateQuantity={updateQuantity}
                  onDelete={deleteItem}
                />
              ))}
            </View>
          </>
        ) : null}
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
  },
  heroCard: {
    minHeight: 129,
    borderRadius: 21,
    paddingHorizontal: 18,
    paddingTop: 17,
    paddingBottom: 16,
    justifyContent: 'space-between',
    gap: 14,
  },
  heroCopy: {
    gap: 4,
  },
  heroEyebrow: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 25,
    fontWeight: '800',
    lineHeight: 31,
  },
  heroSubtitle: {
    fontSize: 12.5,
    fontWeight: '500',
    lineHeight: 17,
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    width: '100%',
    overflow: 'hidden',
  },
  progressFill: {
    height: 7,
    borderRadius: 4,
  },
  errorBanner: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  errorText: {
    fontSize: 13,
    lineHeight: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 13,
    paddingHorizontal: 3,
  },
  completedHeader: {
    marginTop: 22,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
    letterSpacing: 0.95,
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 17,
  },
  itemsList: {
    gap: 14.5,
  },
  loadingState: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  emptyCard: {
    borderWidth: 1.25,
    borderRadius: 21,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
})
