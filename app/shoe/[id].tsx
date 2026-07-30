import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import { useInventory } from '@/context/InventoryContext';
import { useAppColors } from '@/hooks/useAppColors';
import { isLowStock } from '@/types/shoe';

function money(n: number) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
}

export default function ShoeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useAppColors();
  const { getItem, adjustQuantity, deleteItem } = useInventory();
  const item = id ? getItem(id) : undefined;

  if (!item) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={styles.missing}>This item was not found.</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: colors.tint, fontWeight: '600' }}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const low = isLowStock(item);

  const confirmDelete = () => {
    Alert.alert('Delete item', `Remove ${item.brand} ${item.model} from inventory?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteItem(item.id);
          router.replace('/(tabs)/inventory');
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.scroll}>
      <View style={[styles.hero, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={styles.brand}>{item.brand}</Text>
        <Text style={styles.model}>{item.model}</Text>
        <Text style={[styles.meta, { color: colors.muted }]}>
          {item.color} · Size {item.size || '—'} · {item.category}
        </Text>
        <View style={styles.qtyRow}>
          <Text style={[styles.qty, low && { color: colors.warning }]}>{item.quantity}</Text>
          <Text style={[styles.qtyLabel, { color: colors.muted }]}>pairs in stock</Text>
        </View>
        {low ? (
          <Text style={[styles.alert, { color: colors.warning }]}>
            Low stock — minimum is {item.minQuantity}
          </Text>
        ) : null}
      </View>

      <View style={styles.adjustRow}>
        <Pressable
          style={[styles.adjustBtn, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={() => adjustQuantity(item.id, -1)}>
          <Text style={styles.adjustText}>− 1</Text>
        </Pressable>
        <Pressable
          style={[styles.adjustBtn, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={() => adjustQuantity(item.id, 1)}>
          <Text style={[styles.adjustText, { color: colors.tint }]}>+ 1</Text>
        </Pressable>
        <Pressable
          style={[styles.adjustBtn, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={() => adjustQuantity(item.id, 5)}>
          <Text style={[styles.adjustText, { color: colors.tint }]}>+ 5</Text>
        </Pressable>
      </View>

      <Section title="Details" colors={colors}>
        <Row label="SKU" value={item.sku || '—'} colors={colors} />
        <Row label="Location" value={item.location || '—'} colors={colors} />
        <Row label="Cost" value={money(item.costPrice)} colors={colors} />
        <Row label="Retail" value={money(item.retailPrice)} colors={colors} />
        <Row label="Line value (cost)" value={money(item.quantity * item.costPrice)} colors={colors} />
        {item.notes ? <Row label="Notes" value={item.notes} colors={colors} /> : null}
      </Section>

      <Pressable
        style={[styles.primary, { backgroundColor: colors.tint }]}
        onPress={() => router.push(`/shoe/edit/${item.id}`)}>
        <Text style={styles.primaryText}>Edit item</Text>
      </Pressable>
      <Pressable style={styles.dangerBtn} onPress={confirmDelete}>
        <Text style={[styles.dangerText, { color: colors.danger }]}>Delete from inventory</Text>
      </Pressable>
    </ScrollView>
  );
}

function Section({
  title,
  children,
  colors,
}: {
  title: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useAppColors>;
}) {
  return (
    <View style={[styles.section, { borderColor: colors.border, backgroundColor: colors.card }]}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Row({
  label,
  value,
  colors,
}: {
  label: string;
  value: string;
  colors: ReturnType<typeof useAppColors>;
}) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, { color: colors.muted }]}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  missing: { fontSize: 16 },
  hero: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  brand: { fontSize: 14, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  model: { fontSize: 26, fontWeight: '800', marginTop: 4, marginBottom: 8 },
  meta: { fontSize: 15, marginBottom: 16 },
  qtyRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  qty: { fontSize: 36, fontWeight: '800' },
  qtyLabel: { fontSize: 15 },
  alert: { marginTop: 10, fontWeight: '600' },
  adjustRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  adjustBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  adjustText: { fontSize: 17, fontWeight: '700' },
  section: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 10,
  },
  rowLabel: { fontSize: 14, flex: 1 },
  rowValue: { fontSize: 14, fontWeight: '600', flex: 1.2, textAlign: 'right' },
  primary: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  dangerBtn: { alignItems: 'center', paddingVertical: 8 },
  dangerText: { fontSize: 15, fontWeight: '600' },
});
