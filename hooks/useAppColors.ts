import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';

export function useAppColors() {
  const scheme = useColorScheme() ?? 'light';
  return Colors[scheme];
}
