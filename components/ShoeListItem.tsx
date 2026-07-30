import { Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useAppColors } from '@/hooks/useAppColors';
import { isLowStock, type ShoeItem } from '@/types/shoe';

type ShoeListItemProps = {
  item: ShoeItem;
  onPress: () => void;
};

export function ShoeListItem({ item, onPress }: ShoeListItemProps) {
  const colors = useAppColors();
  const low = isLowStock(item);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.9 : 1,
        },
      ]}>
      <View style={[styles.badge, { backgroundColor: colors.background }]}>
        <Text style={styles.badgeText}>{item.size || '—'}</Text>
      </View>
      <View style={styles.main}>
        <Text style={styles.title} numberOfLines={1}>
          {item.brand} {item.model}
        </Text>
        <Text style={[styles.meta, { color: colors.muted }]} numberOfLines={1}>
          {item.color} · {item.category} · SKU {item.sku || '—'}
        </Text>
        <Text style={[styles.location, { color: colors.muted }]} numberOfLines={1}>
          {item.location || 'No location set'}
        </Text>
      </View>
      <View style={styles.qtyCol}>
        <Text style={[styles.qty, low && { color: colors.warning }]}>{item.quantity}</Text>
        <Text style={[styles.qtyLabel, { color: colors.muted }]}>in stock</Text>
        {low ? (
          <Text style={[styles.lowTag, { color: colors.warning }]}>Low</Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 15,
    fontWeight: '700',
  },
  main: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  meta: {
    fontSize: 13,
    marginBottom: 2,
  },
  location: {
    fontSize: 12,
  },
  qtyCol: {
    alignItems: 'flex-end',
    backgroundColor: 'transparent',
    minWidth: 56,
  },
  qty: {
    fontSize: 22,
    fontWeight: '700',
  },
  qtyLabel: {
    fontSize: 11,
  },
  lowTag: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
});
