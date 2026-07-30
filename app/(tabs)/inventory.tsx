import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { ShoeListItem } from '@/components/ShoeListItem';
import { Text } from '@/components/Themed';
import { useInventory } from '@/context/InventoryContext';
import { useAppColors } from '@/hooks/useAppColors';
import { SHOE_CATEGORIES, type ShoeCategory } from '@/types/shoe';

export default function InventoryScreen() {
  const colors = useAppColors();
  const { items, loading } = useInventory();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ShoeCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((item) => (category === 'all' ? true : item.category === category))
      .filter((item) => {
        if (!q) return true;
        const hay = [
          item.brand,
          item.model,
          item.sku,
          item.color,
          item.size,
          item.location,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
  }, [items, query, category]);

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TextInput
        style={[
          styles.search,
          { borderColor: colors.border, backgroundColor: colors.card, color: colors.text },
        ]}
        value={query}
        onChangeText={setQuery}
        placeholder="Search brand, model, SKU, size…"
        placeholderTextColor={colors.muted}
      />
      <FlatList
        horizontal
        data={['all', ...SHOE_CATEGORIES] as const}
        keyExtractor={(c) => c}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        renderItem={({ item: c }) => {
          const active = category === c;
          return (
            <Text
              onPress={() => setCategory(c)}
              style={[
                styles.filterChip,
                {
                  borderColor: active ? colors.tint : colors.border,
                  backgroundColor: active ? colors.tint + '22' : colors.card,
                  color: active ? colors.tint : colors.text,
                },
              ]}>
              {c === 'all' ? 'All' : c}
            </Text>
          );
        }}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={filtered.length === 0 ? styles.flex : styles.list}
        ListEmptyComponent={
          <EmptyState
            title={items.length === 0 ? 'No shoes yet' : 'No matches'}
            message={
              items.length === 0
                ? 'Add your first shoe from the Add tab to start tracking stock.'
                : 'Try a different search or category filter.'
            }
          />
        }
        renderItem={({ item }) => (
          <ShoeListItem item={item} onPress={() => router.push(`/shoe/${item.id}`)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  search: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  filters: { gap: 8, paddingBottom: 12 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    overflow: 'hidden',
    textTransform: 'capitalize',
    fontWeight: '600',
    fontSize: 13,
  },
  list: { paddingBottom: 24 },
  flex: { flexGrow: 1 },
});
