import React from 'react';
import { StyleSheet, View } from 'react-native';

import { WishlistItem } from '../types';
import WishlistItemCard from './WishlistItemCard';



export default function WishlistGrid({ items }: { items: WishlistItem[] }) {
    const rows: WishlistItem[][] = [];

    for (let i = 0; i < items.length; i += 2) {
        const row = items.slice(i, i + 2);
        rows.push(row);
    }

    return (
        <View style={styles.grid}>
            {rows.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((item) => (
                        <WishlistItemCard key={item.id} item={item} />
                    ))}
                    {/* Fill empty cell if row has only one item */}
                    {row.length === 1 && <View style={styles.emptyCell} />}
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    grid: {
        paddingHorizontal: 12,
        gap: 12,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    emptyCell: {
        flex: 1,
    },
});
