export interface ProductShop {
    id: string;
    name: string;
    originalPrice: number;
    images: string[];
    quantity: number;
    description: string;
    price?: number | null;
}

