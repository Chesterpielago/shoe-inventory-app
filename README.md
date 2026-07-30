# Shoe Inventory (Expo + React Native)

Mobile inventory app for tracking shoe stock: sizes, SKUs, pricing, locations, and low-stock alerts. Data is stored locally on the device with AsyncStorage.

## Stack

- [Expo SDK 57](https://docs.expo.dev/) with [Expo Router](https://docs.expo.dev/router/introduction/)
- React Native + TypeScript
- `@react-native-async-storage/async-storage` for persistence

## Run locally

```bash
cd C:\Users\winch\Projects\inventory-app
npm start
```

Then press `w` for web, scan the QR code with **Expo Go** on your phone, or run `npm run android` / `npm run ios` (macOS only for iOS simulator).

## Features

| Tab | Purpose |
|-----|---------|
| **Dashboard** | Total pairs, stock value, low-stock count, quick actions |
| **Stock** | Search and filter by category; open item details |
| **Add** | Create a new shoe line (brand, model, size, SKU, qty, prices, location) |

From an item detail screen you can adjust quantity (+1, −1, +5), edit fields, or delete the line.

## Project layout

- `app/` — Expo Router screens (tabs + shoe detail/edit)
- `context/InventoryContext.tsx` — in-memory state synced to storage
- `lib/inventoryStorage.ts` — AsyncStorage read/write
- `types/shoe.ts` — shoe model and helpers
- `components/` — list rows, forms, stats

## Notes

- Inventory is **device-local**; there is no cloud sync in this version.
- Low stock is when `quantity <= minQuantity` (default minimum is 5 on new items).
