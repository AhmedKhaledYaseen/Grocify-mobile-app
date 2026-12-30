import { Image } from 'expo-image'
import { StatusBar } from 'expo-status-bar'
import { useState } from 'react'
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { ScreenBackdrop } from '@/components/layout/ScreenBackdrop'
import { APP_THEMES } from '@/constants/app-theme'
import { useGrocery } from '@/contexts/GroceryContext'
import {
  GROCERY_CATEGORIES,
  GROCERY_PRIORITIES,
  type GroceryCategory,
  type GroceryPriority,
} from '@/types/grocery'

const SMART_SUGGESTIONS: {
  name: string
  category: GroceryCategory
  quantity: string
  priority: GroceryPriority
}[] = [
  { name: 'Blueberries', category: 'Produce', quantity: '2', priority: 'medium' },
  { name: 'Oat Milk', category: 'Dairy', quantity: '1', priority: 'high' },
  { name: 'Sourdough Baguette', category: 'Bakery', quantity: '1', priority: 'medium' },
  { name: 'Extra Virgin Olive Oil', category: 'Pantry', quantity: '1', priority: 'low' },
  { name: 'Roasted Almonds', category: 'Snacks', quantity: '2', priority: 'medium' },
]

const PRIORITY_LABELS: Record<GroceryPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

export default function PlannerScreen() {
  const colorScheme = useColorScheme()
  const theme = colorScheme === 'dark' ? APP_THEMES.dark : APP_THEMES.light
  const insets = useSafeAreaInsets()

  const {
    pendingCount,
    highPriorityRemaining,
    totalPendingUnits,
    addItem,
  } = useGrocery()

  const [name, setName] = useState('')
  const [quantityText, setQuantityText] = useState('1')
  const [category, setCategory] = useState<GroceryCategory>('Produce')
  const [priority, setPriority] = useState<GroceryPriority>('medium')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [suggestionIndex, setSuggestionIndex] = useState(0)

  const handleMagicWand = () => {
    const preset = SMART_SUGGESTIONS[suggestionIndex % SMART_SUGGESTIONS.length]
    setName(preset.name)
    setQuantityText(preset.quantity)
    setCategory(preset.category)
    setPriority(preset.priority)
    setFeedback(null)
    setSuggestionIndex((prev) => prev + 1)
  }

  const handleSubmit = async () => {
    const trimmed = name.trim()
    if (!trimmed) {
      setFeedback({ type: 'error', text: 'Please enter an item name.' })
      return
    }

    const parsedQty = Number.parseInt(quantityText, 10)
    const quantity = Number.isFinite(parsedQty) && parsedQty > 0 ? parsedQty : 1

    setIsSubmitting(true)
    setFeedback(null)
    const ok = await addItem({
      name: trimmed,
      category,
      quantity,
      priority,
    })
    setIsSubmitting(false)

    if (ok) {
      setName('')
      setQuantityText('1')
      setFeedback({ type: 'success', text: `Added "${trimmed}" to your list.` })
    } else {
      setFeedback({ type: 'error', text: 'Could not save item. Please try again.' })
    }
  }

  return (
    <View style={[styles.root, { backgroundColor: theme.screenBg }]}>
      <StatusBar style={theme.statusBarStyle} />
      <ScreenBackdrop theme={theme} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: insets.top + 18,
              paddingBottom: Math.max(insets.bottom + 116, 132),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Planner overview card */}
          <View
            style={[
              styles.overviewCard,
              {
                backgroundColor: theme.plannerOverviewBg,
                borderColor: theme.plannerOverviewBorder,
              },
            ]}
          >
            <View style={styles.overviewTopRow}>
              <View style={styles.overviewCopy}>
                <Text style={[styles.eyebrow, { color: theme.plannerEyebrow }]}>
                  GROCERY PLANNER
                </Text>
                <Text style={[styles.overviewTitle, { color: theme.plannerTitle }]}>
                  Plan smarter, shop calmer.
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Fill smart grocery suggestion"
                onPress={handleMagicWand}
              >
                <View
                  style={[
                    styles.wandButton,
                    { backgroundColor: theme.plannerWandBg },
                  ]}
                >
                  <Image
                    source={theme.plannerIcons.magicWand}
                    style={styles.wandIcon}
                    contentFit="contain"
                  />
                </View>
              </Pressable>
            </View>

            <Text style={[styles.overviewSubtitle, { color: theme.plannerSubtitle }]}>
              Organize your next grocery run with categories, quantities, and
              priority in one place.
            </Text>

            <View style={styles.metricsRow}>
              <View
                style={[
                  styles.metricTile,
                  {
                    backgroundColor: theme.plannerMetricBg,
                    borderColor: theme.plannerMetricBorder,
                  },
                ]}
              >
                <Text
                  style={[styles.metricLabel, { color: theme.plannerEyebrow }]}
                  numberOfLines={1}
                >
                  PENDING
                </Text>
                <Text style={[styles.metricValue, { color: theme.plannerTitle }]}>
                  {pendingCount}
                </Text>
              </View>

              <View
                style={[
                  styles.metricTile,
                  {
                    backgroundColor: theme.plannerMetricBg,
                    borderColor: theme.plannerMetricBorder,
                  },
                ]}
              >
                <Text
                  style={[styles.metricLabel, { color: theme.plannerEyebrow }]}
                  numberOfLines={1}
                >
                  HIGH PRIORITY
                </Text>
                <Text style={[styles.metricValue, { color: theme.plannerTitle }]}>
                  {highPriorityRemaining}
                </Text>
              </View>

              <View
                style={[
                  styles.metricTile,
                  {
                    backgroundColor: theme.plannerMetricBg,
                    borderColor: theme.plannerMetricBorder,
                  },
                ]}
              >
                <Text
                  style={[styles.metricLabel, { color: theme.plannerEyebrow }]}
                  numberOfLines={1}
                >
                  UNITS
                </Text>
                <Text style={[styles.metricValue, { color: theme.plannerTitle }]}>
                  {totalPendingUnits}
                </Text>
              </View>
            </View>
          </View>

          {/* Grocery collage banner */}
          <View
            style={[
              styles.collageFrame,
              { aspectRatio: theme.plannerCollageAspectRatio },
            ]}
          >
            <Image
              source={theme.plannerCollage}
              style={[styles.collageImage, theme.plannerCollageCrop]}
              contentFit="fill"
            />
          </View>

          {/* Section introduction */}
          <View style={styles.buildIntro}>
            <Text style={[styles.buildEyebrow, { color: theme.plannerEyebrow }]}>
              BUILD YOUR LIST
            </Text>
            <Text style={[styles.buildSubtitle, { color: theme.plannerSubtitle }]}>
              Add items with the right quantity, category, and urgency.
            </Text>
          </View>

          {/* Grocery item form */}
          <View
            style={[
              styles.formCard,
              {
                backgroundColor: theme.formCardBg,
                borderColor: theme.formCardBorder,
              },
            ]}
          >
            {/* Item name */}
            <View style={styles.fieldBlock}>
              <Text style={[styles.fieldLabel, { color: theme.formLabel }]}>
                Item name
              </Text>
              <View
                style={[
                  styles.inputShell,
                  {
                    backgroundColor: theme.inputBg,
                    borderColor: theme.inputBorder,
                  },
                ]}
              >
                <Image
                  source={theme.plannerIcons.shoppingBag}
                  style={styles.inputIcon}
                  contentFit="contain"
                />
                <TextInput
                  style={[styles.textInput, { color: theme.inputText }]}
                  value={name}
                  onChangeText={(text) => {
                    setName(text)
                    if (feedback) setFeedback(null)
                  }}
                  placeholder="Ex: Blueberries"
                  placeholderTextColor={theme.inputPlaceholder}
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* Quantity */}
            <View style={styles.fieldBlock}>
              <Text style={[styles.fieldLabel, { color: theme.formLabel }]}>
                Quantity
              </Text>
              <View
                style={[
                  styles.inputShell,
                  {
                    backgroundColor: theme.inputBg,
                    borderColor: theme.inputBorder,
                  },
                ]}
              >
                <Image
                  source={theme.plannerIcons.numberSign}
                  style={styles.inputIcon}
                  contentFit="contain"
                />
                <TextInput
                  style={[styles.textInput, { color: theme.inputText }]}
                  value={quantityText}
                  onChangeText={(text) =>
                    setQuantityText(text.replace(/[^0-9]/g, ''))
                  }
                  placeholder="1"
                  placeholderTextColor={theme.inputPlaceholder}
                  keyboardType="number-pad"
                  returnKeyType="done"
                />
              </View>
            </View>

            {/* Category */}
            <View style={styles.fieldBlock}>
              <Text style={[styles.fieldLabel, { color: theme.formLabel }]}>
                Category
              </Text>
              <View style={styles.chipsWrap}>
                {GROCERY_CATEGORIES.map((cat) => {
                  const isActive = category === cat
                  return (
                    <Pressable
                      key={cat}
                      accessibilityRole="button"
                      accessibilityState={{ selected: isActive }}
                      onPress={() => setCategory(cat)}
                    >
                      <View
                        style={[
                          styles.categoryChip,
                          {
                            backgroundColor: isActive
                              ? theme.chipActiveBg
                              : theme.chipInactiveBg,
                          },
                        ]}
                      >
                        <Image
                          source={theme.plannerIcons.categories[cat]}
                          style={styles.categoryIcon}
                          tintColor={
                            isActive
                              ? theme.chipActiveText
                              : theme.chipInactiveText
                          }
                          contentFit="contain"
                        />
                        <Text
                          style={[
                            styles.chipLabel,
                            {
                              color: isActive
                                ? theme.chipActiveText
                                : theme.chipInactiveText,
                              fontWeight: isActive ? '600' : '500',
                            },
                          ]}
                        >
                          {cat}
                        </Text>
                      </View>
                    </Pressable>
                  )
                })}
              </View>
            </View>

            {/* Priority */}
            <View style={styles.fieldBlock}>
              <Text style={[styles.mutedFieldLabel, { color: theme.formMutedLabel }]}>
                Priority
              </Text>
              <View style={styles.priorityRow}>
                {GROCERY_PRIORITIES.map((level) => {
                  const isActive = priority === level
                  return (
                    <Pressable
                      key={level}
                      accessibilityRole="button"
                      accessibilityState={{ selected: isActive }}
                      onPress={() => setPriority(level)}
                      style={styles.priorityPressable}
                    >
                      <View
                        style={[
                          styles.priorityChip,
                          {
                            backgroundColor: isActive
                              ? theme.priorityActiveBg
                              : theme.priorityInactiveBg,
                          },
                        ]}
                      >
                        <Image
                          source={theme.plannerIcons.priorities[level]}
                          style={styles.priorityIcon}
                          tintColor={
                            isActive
                              ? theme.chipActiveText
                              : theme.chipInactiveText
                          }
                          contentFit="contain"
                        />
                        <Text
                          style={[
                            styles.chipLabel,
                            {
                              color: isActive
                                ? theme.chipActiveText
                                : theme.chipInactiveText,
                              fontWeight: isActive ? '600' : '500',
                            },
                          ]}
                        >
                          {PRIORITY_LABELS[level]}
                        </Text>
                      </View>
                    </Pressable>
                  )
                })}
              </View>
            </View>

            {feedback ? (
              <View
                style={[
                  styles.feedbackBanner,
                  {
                    backgroundColor:
                      feedback.type === 'error'
                        ? theme.errorBg
                        : theme.chipInactiveBg,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.feedbackText,
                    {
                      color:
                        feedback.type === 'error'
                          ? theme.errorText
                          : theme.chipInactiveText,
                    },
                  ]}
                >
                  {feedback.text}
                </Text>
              </View>
            ) : null}

            {/* Primary Add CTA */}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add item to grocery list"
              disabled={isSubmitting}
              onPress={handleSubmit}
              style={styles.submitPressable}
            >
              <View
                style={[
                  styles.submitButton,
                  {
                    backgroundColor: theme.primaryCtaBg,
                    opacity: isSubmitting ? 0.7 : 1,
                  },
                ]}
              >
                {isSubmitting ? (
                  <ActivityIndicator size="small" color={theme.primaryCtaText} />
                ) : (
                  <Text
                    style={[
                      styles.submitLabel,
                      { color: theme.primaryCtaText },
                    ]}
                  >
                    Add to grocery list
                  </Text>
                )}
              </View>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 15,
  },
  overviewCard: {
    borderRadius: 22,
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 17,
    gap: 9,
  },
  overviewTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  overviewCopy: {
    flex: 1,
    gap: 6,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 15,
    letterSpacing: 1.6,
  },
  overviewTitle: {
    fontSize: 25,
    fontWeight: '700',
    lineHeight: 31,
  },
  wandButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wandIcon: {
    width: 25,
    height: 25,
  },
  overviewSubtitle: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 17,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 2,
  },
  metricTile: {
    flex: 1,
    minHeight: 65,
    borderRadius: 15,
    borderWidth: 1,
    paddingTop: 10,
    paddingBottom: 9,
    paddingLeft: 11,
    paddingRight: 9,
    gap: 3,
  },
  metricLabel: {
    fontSize: 9.5,
    fontWeight: '500',
    lineHeight: 15,
    letterSpacing: 1.1,
  },
  metricValue: {
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 22,
  },
  collageFrame: {
    width: '100%',
    borderRadius: 26,
    overflow: 'hidden',
  },
  collageImage: {
    position: 'absolute',
  },
  buildIntro: {
    paddingHorizontal: 3,
    gap: 3,
  },
  buildEyebrow: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
    letterSpacing: 1.25,
  },
  buildSubtitle: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 17,
  },
  formCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 14,
    paddingTop: 15,
    gap: 14,
  },
  fieldBlock: {
    gap: 7,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
  },
  mutedFieldLabel: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 17,
  },
  inputShell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    borderRadius: 13,
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  inputIcon: {
    width: 16,
    height: 16,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    lineHeight: 19,
    paddingVertical: 0,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  categoryIcon: {
    width: 14,
    height: 14,
  },
  chipLabel: {
    fontSize: 12,
    lineHeight: 16,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 7,
  },
  priorityPressable: {
    flex: 1,
  },
  priorityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 32,
    borderRadius: 16,
  },
  priorityIcon: {
    width: 13,
    height: 13,
  },
  feedbackBanner: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  feedbackText: {
    fontSize: 12.5,
    fontWeight: '500',
    textAlign: 'center',
  },
  submitPressable: {
    width: '100%',
    marginTop: 2,
  },
  submitButton: {
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitLabel: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 18,
  },
})
