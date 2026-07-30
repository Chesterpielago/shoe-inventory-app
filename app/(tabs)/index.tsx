import { router } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { QuickAction, StatCard } from '@/components/StatCard';
import { ShoeListItem } from '@/components/ShoeListItem';
import { Text } from '@/components/Themed';
import { useInventory } from '@/context/InventoryContext';
import { useAppColors } from '@/hooks/useAppColors';
import { stockValue, totalUnits } from '@/types/shoe';

function formatMoney(n: number) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export default function DashboardScreen() {
  const colors = useAppColors();
  const { items, loading, lowStockItems } = useInventory();

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  const uniqueSkus = new Set(items.map((i) => `${i.brand}|${i.model}|${i.size}|${i.color}`)).size;

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>Shoe inventory</Text>
      <Text style={[styles.sub, { color: colors.muted }]}>
        Track pairs, sizes, and low-stock alerts on device.
      </Text>

      <View style={styles.statsRow}>
        <StatCard label="Total pairs" value={String(totalUnits(items))} hint={`${items.length} line items`} />
        <StatCard label="SKUs tracked" value={String(uniqueSkus)} />
      </View>
      <View style={styles.statsRow}>
        <StatCard
          label="Stock value (cost)"
          value={formatMoney(stockValue(items))}
          variant="success"
        />
        <StatCard
          label="Low stock"
          value={String(lowStockItems.length)}
          hint="At or below minimum"
          variant={lowStockItems.length > 0 ? 'warning' : 'default'}
        />
      </View>

      <Text style={styles.sectionTitle}>Quick actions</Text>
      <QuickAction
        title="Add new shoe"
        subtitle="Create a stock line with size, SKU, and pricing"
        onPress={() => router.push('/(tabs)/add')}
      />
      <QuickAction
        title="Browse all stock"
        subtitle="Search and filter your full inventory"
        onPress={() => router.push('/(tabs)/inventory')}
      />

      <Text style={styles.sectionTitle}>Needs attention</Text>
      {lowStockItems.length === 0 ? (
        <EmptyState title="All stocked up" message="No items are below their minimum quantity." />
      ) : (
        lowStockItems.slice(0, 5).map((item) => (
          <ShoeListItem
            key={item.id}
            item={item}
            onPress={() => router.push(`/shoe/${item.id}`)}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  scroll: { padding: 16, paddingBottom: 32 },
  heading: { fontSize: 28, fontWeight: '800', marginBottom: 6 },
  sub: { fontSize: 14, marginBottom: 20, lineHeight: 20 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginTop: 20, marginBottom: 12 },
});
