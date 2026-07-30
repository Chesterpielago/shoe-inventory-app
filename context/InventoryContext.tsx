import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { loadShoes, saveShoes } from '@/lib/inventoryStorage';
import type { ShoeInput, ShoeItem } from '@/types/shoe';
import { isLowStock } from '@/types/shoe';

function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

type InventoryContextValue = {
  items: ShoeItem[];
  loading: boolean;
  ready: boolean;
  lowStockItems: ShoeItem[];
  addItem: (input: ShoeInput) => Promise<ShoeItem>;
  updateItem: (id: string, input: ShoeInput) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  adjustQuantity: (id: string, delta: number) => Promise<void>;
  getItem: (id: string) => ShoeItem | undefined;
  refresh: () => Promise<void>;
};

const InventoryContext = createContext<InventoryContextValue | null>(null);

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ShoeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  const persist = useCallback(async (next: ShoeItem[]) => {
    setItems(next);
    await saveShoes(next);
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    const loaded = await loadShoes();
    setItems(loaded);
    setLoading(false);
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addItem = useCallback(
    async (input: ShoeInput) => {
      const now = new Date().toISOString();
      const item: ShoeItem = { ...input, id: newId(), createdAt: now, updatedAt: now };
      const next = [...items, item];
      await persist(next);
      return item;
    },
    [items, persist]
  );

  const updateItem = useCallback(
    async (id: string, input: ShoeInput) => {
      const next = items.map((item) =>
        item.id === id ? { ...item, ...input, updatedAt: new Date().toISOString() } : item
      );
      await persist(next);
    },
    [items, persist]
  );

  const deleteItem = useCallback(
    async (id: string) => {
      await persist(items.filter((item) => item.id !== id));
    },
    [items, persist]
  );

  const adjustQuantity = useCallback(
    async (id: string, delta: number) => {
      const next = items.map((item) => {
        if (item.id !== id) return item;
        const quantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity, updatedAt: new Date().toISOString() };
      });
      await persist(next);
    },
    [items, persist]
  );

  const getItem = useCallback((id: string) => items.find((item) => item.id === id), [items]);

  const lowStockItems = useMemo(() => items.filter(isLowStock), [items]);

  const value = useMemo(
    () => ({
      items,
      loading,
      ready,
      lowStockItems,
      addItem,
      updateItem,
      deleteItem,
      adjustQuantity,
      getItem,
      refresh,
    }),
    [
      items,
      loading,
      ready,
      lowStockItems,
      addItem,
      updateItem,
      deleteItem,
      adjustQuantity,
      getItem,
      refresh,
    ]
  );

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory() {
  const ctx = useContext(InventoryContext);
  if (!ctx) {
    throw new Error('useInventory must be used within InventoryProvider');
  }
  return ctx;
}
