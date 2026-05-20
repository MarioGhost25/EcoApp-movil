import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { WishlistItem, WishlistState } from "./types"


export const useWishItemsStore = create<WishlistState>()(
    persist(
        (set, get) => ({

            items: [],

            addItem: (item: WishlistItem) => {
                set({ items: [...get().items, item] })
            },
            removeItem: (item: WishlistItem) => {
                set({ items: get().items.filter((i) => i.id !== item.id) })
            },
            toggleItem: (item: WishlistItem) => {
                const items = get().items;
                const exists = items.some((i) => i.id === item.id);
                set({ items: exists ? items.filter((i) => i.id !== item.id) : [...items, item] });
            }
        }),
        {
            name: 'wishlist',
            storage: createJSONStorage(() => AsyncStorage),
        }

    ))