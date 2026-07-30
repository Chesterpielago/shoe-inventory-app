import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ShoeForm } from '@/components/ShoeForm';
import { Text } from '@/components/Themed';
import { useInventory } from '@/context/InventoryContext';
import { useAppColors } from '@/hooks/useAppColors';
import { createEmptyShoeInput } from '@/types/shoe';

export default function EditShoeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useAppColors();
  const { getItem, updateItem } = useInventory();
  const item = id ? getItem(id) : undefined;

  if (!item) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text>Item not found.</Text>
      </View>
    );
  }

  const { id: _id, createdAt, updatedAt, ...rest } = item;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ShoeForm
        initial={{ ...createEmptyShoeInput(), ...rest }}
        submitLabel="Save changes"
        onSubmit={async (values) => {
          await updateItem(item.id, values);
          router.back();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
