import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ProductShop } from '@/features/shop/types';
import ShopProductCard from './ShopProductCard';

export default function ShopProductGrid({ products }: { products: ProductShop[] }) {
    const rows: ProductShop[][] = [];

    for (let i = 0; i < products.length; i += 2) {
        const row = products.slice(i, i + 2);
        rows.push(row);
    }

    return (
        <View style={styles.container}>
            {rows.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((product) => (
                        <ShopProductCard key={product.id} product={product} />
                    ))}
                    {/* Fill empty slot if odd number of products in last row */}
                    {row.length < 2 && <View style={styles.emptySlot} />}
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        paddingTop: 4,
        gap: 12,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    emptySlot: {
        flex: 1,
    },
});
