import { getItem, setItem } from '@/lib/kvStorage';

import type { ShoeItem } from '@/types/shoe';

const STORAGE_KEY = '@inventory-app/shoes';

export async function loadShoes(): Promise<ShoeItem[]> {
  const raw = await getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as ShoeItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveShoes(items: ShoeItem[]): Promise<void> {
  await setItem(STORAGE_KEY, JSON.stringify(items));
}
