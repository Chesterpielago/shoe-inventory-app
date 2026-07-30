import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';

import { Text, View } from '@/components/Themed';
import { useAppColors } from '@/hooks/useAppColors';
import { SHOE_CATEGORIES, type ShoeInput } from '@/types/shoe';

type ShoeFormProps = {
  initial: ShoeInput;
  submitLabel: string;
  onSubmit: (values: ShoeInput) => void | Promise<void>;
};

function parseNumber(value: string, fallback = 0): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function ShoeForm({ initial, submitLabel, onSubmit }: ShoeFormProps) {
  const colors = useAppColors();
  const [values, setValues] = useState<ShoeInput>(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fieldStyle = [
    styles.input,
    { borderColor: colors.border, color: colors.text, backgroundColor: colors.card },
  ];

  const update = <K extends keyof ShoeInput>(key: K, value: ShoeInput[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    setError(null);
    if (!values.brand.trim() || !values.model.trim()) {
      setError('Brand and model are required.');
      return;
    }
    setSaving(true);
    try {
      await onSubmit({
        ...values,
        brand: values.brand.trim(),
        model: values.model.trim(),
        sku: values.sku.trim(),
        size: values.size.trim(),
        color: values.color.trim(),
        location: values.location.trim(),
        notes: values.notes?.trim() || '',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Field label="Brand *">
          <TextInput
            style={fieldStyle}
            value={values.brand}
            onChangeText={(t) => update('brand', t)}
            placeholder="Nike, Adidas…"
            placeholderTextColor={colors.muted}
          />
        </Field>
        <Field label="Model *">
          <TextInput
            style={fieldStyle}
            value={values.model}
            onChangeText={(t) => update('model', t)}
            placeholder="Air Max 90"
            placeholderTextColor={colors.muted}
          />
        </Field>
        <View style={styles.row}>
          <Field label="Size" style={styles.half}>
            <TextInput
              style={fieldStyle}
              value={values.size}
              onChangeText={(t) => update('size', t)}
              placeholder="9.5"
              placeholderTextColor={colors.muted}
            />
          </Field>
          <Field label="Color" style={styles.half}>
            <TextInput
              style={fieldStyle}
              value={values.color}
              onChangeText={(t) => update('color', t)}
              placeholder="White/Black"
              placeholderTextColor={colors.muted}
            />
          </Field>
        </View>
        <Field label="SKU">
          <TextInput
            style={fieldStyle}
            value={values.sku}
            onChangeText={(t) => update('sku', t)}
            placeholder="SHOE-001"
            placeholderTextColor={colors.muted}
            autoCapitalize="characters"
          />
        </Field>
        <Field label="Category">
          <View style={styles.chips}>
            {SHOE_CATEGORIES.map((cat) => {
              const selected = values.category === cat;
              return (
                <Pressable
                  key={cat}
                  onPress={() => update('category', cat)}
                  style={[
                    styles.chip,
                    {
                      borderColor: selected ? colors.tint : colors.border,
                      backgroundColor: selected ? colors.tint + '22' : colors.card,
                    },
                  ]}>
                  <Text style={[styles.chipText, selected && { color: colors.tint }]}>
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Field>
        <View style={styles.row}>
          <Field label="Quantity" style={styles.half}>
            <TextInput
              style={fieldStyle}
              value={String(values.quantity)}
              onChangeText={(t) => update('quantity', Math.max(0, parseNumber(t)))}
              keyboardType="number-pad"
            />
          </Field>
          <Field label="Min stock alert" style={styles.half}>
            <TextInput
              style={fieldStyle}
              value={String(values.minQuantity)}
              onChangeText={(t) => update('minQuantity', Math.max(0, parseNumber(t)))}
              keyboardType="number-pad"
            />
          </Field>
        </View>
        <View style={styles.row}>
          <Field label="Cost ($)" style={styles.half}>
            <TextInput
              style={fieldStyle}
              value={String(values.costPrice)}
              onChangeText={(t) => update('costPrice', Math.max(0, parseNumber(t)))}
              keyboardType="decimal-pad"
            />
          </Field>
          <Field label="Retail ($)" style={styles.half}>
            <TextInput
              style={fieldStyle}
              value={String(values.retailPrice)}
              onChangeText={(t) => update('retailPrice', Math.max(0, parseNumber(t)))}
              keyboardType="decimal-pad"
            />
          </Field>
        </View>
        <Field label="Storage location">
          <TextInput
            style={fieldStyle}
            value={values.location}
            onChangeText={(t) => update('location', t)}
            placeholder="Aisle 3 · Shelf B"
            placeholderTextColor={colors.muted}
          />
        </Field>
        <Field label="Notes">
          <TextInput
            style={[fieldStyle, styles.notes]}
            value={values.notes ?? ''}
            onChangeText={(t) => update('notes', t)}
            placeholder="Optional notes"
            placeholderTextColor={colors.muted}
            multiline
          />
        </Field>
        {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}
        <Pressable
          onPress={handleSubmit}
          disabled={saving}
          style={({ pressed }) => [
            styles.submit,
            {
              backgroundColor: colors.tint,
              opacity: saving || pressed ? 0.85 : 1,
            },
          ]}>
          <Text style={styles.submitText}>{saving ? 'Saving…' : submitLabel}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  children,
  style,
}: {
  label: string;
  children: React.ReactNode;
  style?: object;
}) {
  const colors = useAppColors();
  return (
    <View style={[styles.field, style]}>
      <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 40 },
  field: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    fontSize: 16,
  },
  notes: { minHeight: 88, textAlignVertical: 'top' },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: { fontSize: 13, fontWeight: '600', textTransform: 'capitalize' },
  error: { marginBottom: 12, fontSize: 14 },
  submit: {
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
