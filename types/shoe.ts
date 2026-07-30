export const SHOE_CATEGORIES = [
  'sneakers',
  'boots',
  'sandals',
  'dress',
  'athletic',
  'other',
] as const;

export type ShoeCategory = (typeof SHOE_CATEGORIES)[number];

export interface ShoeItem {
  id: string;
  brand: string;
  model: string;
  sku: string;
  size: string;
  color: string;
  category: ShoeCategory;
  quantity: number;
  minQuantity: number;
  costPrice: number;
  retailPrice: number;
  location: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type ShoeInput = Omit<ShoeItem, 'id' | 'createdAt' | 'updatedAt'>;

export function createEmptyShoeInput(): ShoeInput {
  return {
    brand: '',
    model: '',
    sku: '',
    size: '',
    color: '',
    category: 'sneakers',
    quantity: 0,
    minQuantity: 5,
    costPrice: 0,
    retailPrice: 0,
    location: '',
    notes: '',
  };
}

export function isLowStock(item: ShoeItem): boolean {
  return item.quantity <= item.minQuantity;
}

export function stockValue(items: ShoeItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.costPrice, 0);
}

export function totalUnits(items: ShoeItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
