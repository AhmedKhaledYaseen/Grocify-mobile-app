import { Image } from 'expo-image'
import { Pressable, StyleSheet, Text, View } from 'react-native'

import type { AppTheme } from '@/constants/app-theme'
import type { GroceryItem, GroceryPriority } from '@/types/grocery'

interface GroceryItemCardProps {
  item: GroceryItem
  theme: AppTheme
  onTogglePurchased: (id: string, purchased: boolean) => void
  onUpdateQuantity: (id: string, quantity: number) => void
  onDelete: (id: string) => void
}

function normalizePriority(priority: string): GroceryPriority {
  const lower = priority.toLowerCase()
  if (lower === 'high') return 'high'
  if (lower === 'low') return 'low'
  return 'medium'
}

export function GroceryItemCard({
  item,
  theme,
  onTogglePurchased,
  onUpdateQuantity,
  onDelete,
}: GroceryItemCardProps) {
  const priorityKey = normalizePriority(item.priority)
  const priorityStyle = theme.priorityBadges[priorityKey]
  const canDecrease = item.quantity > 1

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.cardBg,
          borderColor: theme.cardBorder,
          opacity: item.purchased ? 0.72 : 1,
        },
      ]}
    >
      {/* Completion toggle */}
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        accessibilityLabel={`Mark ${item.name} as ${item.purchased ? 'pending' : 'completed'}`}
        onPress={() => onTogglePurchased(item.id, !item.purchased)}
        hitSlop={8}
        style={styles.checkControl}
      >
        {item.purchased ? (
          <View
            style={[
              styles.checkedCircle,
              { backgroundColor: theme.completedCheckBg },
            ]}
          >
            <Image
              source={theme.insightsIcons.completedCheck}
              style={styles.checkedIcon}
              tintColor={theme.completedCheckIcon}
              contentFit="contain"
            />
          </View>
        ) : (
          <Image
            source={theme.listIcons.checkUnchecked}
            style={styles.uncheckedSvg}
            contentFit="contain"
          />
        )}
      </Pressable>

      {/* Middle item details */}
      <View style={styles.details}>
        <View style={styles.headingRow}>
          <Text
            style={[
              styles.itemName,
              {
                color: theme.itemTitle,
                textDecorationLine: item.purchased ? 'line-through' : 'none',
              },
            ]}
            numberOfLines={1}
          >
            {item.name}
          </Text>

          <View
            style={[
              styles.priorityPill,
              { backgroundColor: priorityStyle.bg },
            ]}
          >
            <Text
              style={[
                styles.priorityText,
                { color: priorityStyle.text },
              ]}
            >
              {priorityKey.toUpperCase()}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.categoryPill,
            { backgroundColor: theme.categoryChipBg },
          ]}
        >
          <Text
            style={[
              styles.categoryText,
              { color: theme.categoryChipText },
            ]}
          >
            {item.category}
          </Text>
        </View>

        <View style={styles.stepperRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Decrease ${item.name} quantity`}
            disabled={!canDecrease}
            onPress={() => onUpdateQuantity(item.id, item.quantity - 1)}
            hitSlop={6}
          >
            <View
              style={[
                styles.stepperButton,
                {
                  backgroundColor: theme.stepperBtnBg,
                  borderColor: theme.stepperBtnBorder,
                  opacity: canDecrease ? 1 : 0.45,
                },
              ]}
            >
              <Image
                source={theme.listIcons.minus}
                style={styles.stepperGlyph}
                contentFit="contain"
              />
            </View>
          </Pressable>

          <View style={styles.quantityBox}>
            <Text style={[styles.quantityText, { color: theme.itemTitle }]}>
              {item.quantity}
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Increase ${item.name} quantity`}
            onPress={() => onUpdateQuantity(item.id, item.quantity + 1)}
            hitSlop={6}
          >
            <View
              style={[
                styles.stepperButton,
                {
                  backgroundColor: theme.stepperBtnBg,
                  borderColor: theme.stepperBtnBorder,
                },
              ]}
            >
              <Image
                source={theme.listIcons.plus}
                style={styles.stepperGlyph}
                contentFit="contain"
              />
            </View>
          </Pressable>
        </View>
      </View>

      {/* Delete action */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Delete ${item.name}`}
        onPress={() => onDelete(item.id)}
        hitSlop={6}
      >
        <View
          style={[
            styles.deleteButton,
            { backgroundColor: theme.deleteBtnBg },
          ]}
        >
          <Image
            source={theme.listIcons.trash}
            style={styles.deleteGlyph}
            contentFit="contain"
          />
        </View>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    padding: 14,
    borderRadius: 21,
    borderWidth: 1.25,
    width: '100%',
  },
  checkControl: {
    width: 21,
    height: 31,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uncheckedSvg: {
    width: 21,
    height: 31,
  },
  checkedCircle: {
    width: 21,
    height: 21,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedIcon: {
    width: 14,
    height: 14,
  },
  details: {
    flex: 1,
    gap: 9,
    alignItems: 'flex-start',
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    minHeight: 25,
    gap: 8,
  },
  itemName: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '600',
    lineHeight: 20,
  },
  priorityPill: {
    height: 21,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priorityText: {
    fontSize: 10.5,
    fontWeight: '600',
    lineHeight: 15,
    letterSpacing: 0.2,
  },
  categoryPill: {
    height: 21,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryText: {
    fontSize: 10.5,
    fontWeight: '600',
    lineHeight: 15,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  stepperButton: {
    width: 28,
    height: 28,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperGlyph: {
    width: 14,
    height: 14,
  },
  quantityBox: {
    minWidth: 25,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteGlyph: {
    width: 15,
    height: 15,
  },
})
