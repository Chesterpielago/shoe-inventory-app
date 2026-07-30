import { Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useAppColors } from '@/hooks/useAppColors';

type StatCardProps = {
  label: string;
  value: string;
  hint?: string;
  variant?: 'default' | 'warning' | 'success';
};

export function StatCard({ label, value, hint, variant = 'default' }: StatCardProps) {
  const colors = useAppColors();
  const accent =
    variant === 'warning' ? colors.warning : variant === 'success' ? colors.success : colors.tint;

  return (
    <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.card }]}>
      <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
      <Text style={[styles.value, { color: accent }]}>{value}</Text>
      {hint ? <Text style={[styles.hint, { color: colors.muted }]}>{hint}</Text> : null}
    </View>
  );
}

type QuickActionProps = {
  title: string;
  subtitle: string;
  onPress: () => void;
};

export function QuickAction({ title, subtitle, onPress }: QuickActionProps) {
  const colors = useAppColors();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={[styles.actionSubtitle, { color: colors.muted }]}>{subtitle}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
  },
  hint: {
    fontSize: 12,
    marginTop: 4,
  },
  action: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 13,
  },
});
