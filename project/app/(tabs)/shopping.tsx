import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Trash2, Plus, Check, ShoppingCart } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { Spacing, BorderRadius } from '@/constants/Spacing';
import { ShoppingItem } from '@/types/Recipe';

export default function ShoppingScreen() {
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([
    {
      id: '1',
      name: 'Arborio Rice',
      amount: '1.5',
      unit: 'cups',
      recipeTitle: 'Mushroom Risotto',
      isCompleted: false,
    },
    {
      id: '2',
      name: 'Mixed Mushrooms',
      amount: '300',
      unit: 'g',
      recipeTitle: 'Mushroom Risotto',
      isCompleted: true,
    },
    {
      id: '3',
      name: 'Parmesan Cheese',
      amount: '100',
      unit: 'g',
      recipeTitle: 'Mushroom Risotto',
      isCompleted: false,
    },
    {
      id: '4',
      name: 'Pizza Dough',
      amount: '1',
      unit: 'ball',
      recipeTitle: 'Margherita Pizza',
      isCompleted: false,
    },
    {
      id: '5',
      name: 'Fresh Mozzarella',
      amount: '200',
      unit: 'g',
      recipeTitle: 'Margherita Pizza',
      isCompleted: false,
    },
  ]);

  const toggleComplete = (id: string) => {
    setShoppingItems(items =>
      items.map(item =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  };

  const removeItem = (id: string) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your shopping list?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            setShoppingItems(items => items.filter(item => item.id !== id));
          },
        },
      ]
    );
  };

  const clearCompleted = () => {
    Alert.alert(
      'Clear Completed',
      'Remove all completed items from your shopping list?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            setShoppingItems(items => items.filter(item => !item.isCompleted));
          },
        },
      ]
    );
  };

  const completedCount = shoppingItems.filter(item => item.isCompleted).length;
  const totalCount = shoppingItems.length;

  const groupedItems = shoppingItems.reduce((acc, item) => {
    if (!acc[item.recipeTitle]) {
      acc[item.recipeTitle] = [];
    }
    acc[item.recipeTitle].push(item);
    return acc;
  }, {} as Record<string, ShoppingItem[]>);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Shopping List</Text>
          <Text style={styles.headerSubtitle}>
            {completedCount} of {totalCount} items completed
          </Text>
        </View>
        {completedCount > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={clearCompleted}>
            <Text style={styles.clearButtonText}>Clear Completed</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }
            ]}
          />
        </View>
      </View>

      {/* Shopping List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {totalCount === 0 ? (
          <View style={styles.emptyState}>
            <ShoppingCart size={64} color={Colors.textLight} strokeWidth={1.5} />
            <Text style={styles.emptyTitle}>Your shopping list is empty</Text>
            <Text style={styles.emptySubtitle}>
              Add ingredients from recipes to start building your list
            </Text>
            <TouchableOpacity style={styles.addRecipeButton}>
              <Plus size={20} color={Colors.background} strokeWidth={2} />
              <Text style={styles.addRecipeButtonText}>Browse Recipes</Text>
            </TouchableOpacity>
          </View>
        ) : (
          Object.entries(groupedItems).map(([recipeTitle, items]) => (
            <View key={recipeTitle} style={styles.recipeGroup}>
              <Text style={styles.recipeTitle}>{recipeTitle}</Text>
              {items.map((item) => (
                <View key={item.id} style={styles.shoppingItem}>
                  <TouchableOpacity
                    style={styles.itemContent}
                    onPress={() => toggleComplete(item.id)}
                  >
                    <View style={[
                      styles.checkbox,
                      item.isCompleted && styles.checkboxCompleted
                    ]}>
                      {item.isCompleted && (
                        <Check size={16} color={Colors.background} strokeWidth={2} />
                      )}
                    </View>
                    <View style={styles.itemDetails}>
                      <Text style={[
                        styles.itemName,
                        item.isCompleted && styles.itemNameCompleted
                      ]}>
                        {item.name}
                      </Text>
                      <Text style={styles.itemAmount}>
                        {item.amount} {item.unit}
                      </Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => removeItem(item.id)}
                  >
                    <Trash2 size={18} color={Colors.error} strokeWidth={2} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ))
        )}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Add Item Button */}
      {totalCount > 0 && (
        <View style={styles.fab}>
          <TouchableOpacity style={styles.fabButton}>
            <Plus size={24} color={Colors.background} strokeWidth={2} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 32,
    fontFamily: 'Inter-Bold',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: Colors.textSecondary,
  },
  clearButton: {
    backgroundColor: Colors.error,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  clearButtonText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: Colors.background,
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.success,
    borderRadius: BorderRadius.sm,
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: Colors.text,
    marginLeft: Spacing.sm,
  },
  filterButton: {
    backgroundColor: Colors.surface,
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  filtersContainer: {
    marginBottom: Spacing.md,
  },
  filtersContent: {
    paddingHorizontal: Spacing.lg,
  },
  filterChip: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: Colors.background,
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  suggestionIcon: {
    marginRight: Spacing.sm,
  },
  suggestionText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: Colors.text,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  quickAction: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    minWidth: 80,
  },
  quickActionEmoji: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  quickActionText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: Colors.text,
  },
  recipeGroup: {
    backgroundColor: Colors.card,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  recipeTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  shoppingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  itemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.border,
    marginRight: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: Colors.text,
    marginBottom: 2,
  },
  itemNameCompleted: {
    textDecorationLine: 'line-through',
    color: Colors.textLight,
  },
  itemAmount: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: Colors.textSecondary,
  },
  deleteButton: {
    padding: Spacing.xs,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: Colors.text,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  emptySubtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  addRecipeButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  addRecipeButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: Colors.background,
    marginLeft: Spacing.xs,
  },
  fab: {
    position: 'absolute',
    bottom: Spacing.lg,
    right: Spacing.lg,
  },
  fabButton: {
    width: 56,
    height: 56,
    backgroundColor: Colors.primary,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadowDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  bottomSpacer: {
    height: 100,
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  noResultsText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: Colors.textLight,
    marginTop: Spacing.sm,
  },
});