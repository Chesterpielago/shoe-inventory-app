import { router } from 'expo-router';
import { Alert, StyleSheet, View } from 'react-native';

import { ShoeForm } from '@/components/ShoeForm';
import { useInventory } from '@/context/InventoryContext';
import { useAppColors } from '@/hooks/useAppColors';
import { createEmptyShoeInput } from '@/types/shoe';

export default function AddShoeScreen() {
  const colors = useAppColors();
  const { addItem } = useInventory();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ShoeForm
        initial={createEmptyShoeInput()}
        submitLabel="Add to inventory"
        onSubmit={async (values) => {
          const item = await addItem(values);
          Alert.alert('Added', `${item.brand} ${item.model} is now in stock.`, [
            { text: 'View', onPress: () => router.push(`/shoe/${item.id}`) },
            { text: 'Add another', style: 'cancel' },
          ]);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
