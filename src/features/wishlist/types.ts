
export interface WishlistState {
    items: WishlistItem[];
    addItem: (item: WishlistItem) => void;
    removeItem: (item: WishlistItem) => void;
    toggleItem: (item: WishlistItem) => void;
}

export interface WishlistItem {
    id: string;
    name: string;
    originalPrice: number;
    images: string[];
    quantity: number;
    description: string;
}