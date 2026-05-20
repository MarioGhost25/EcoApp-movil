import { useShoppingCartStore } from '@/features/cart/store';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useWishItemsStore } from '../store';
import { WishlistItem } from '../types';


interface WishlistItemCardProps {
    item: WishlistItem;
}

export default function WishlistItemCard({ item }: WishlistItemCardProps) {
    const { removeItem } = useWishItemsStore();
    const { addItem } = useShoppingCartStore();

    return (
        <View style={styles.card}>
            {/* Image Area */}
            <View style={[styles.imageArea, { backgroundColor: '#f9f9f9' }]}>
                <Image
                    source={{ uri: item.images && item.images.length > 0 ? item.images[0] : undefined }}
                    style={styles.productImage}
                    resizeMode="cover"
                />

                {/* Heart Button */}
                <TouchableOpacity
                    style={styles.heartButton}
                    activeOpacity={0.7}
                    onPress={() => removeItem(item)}
                >
                    <Ionicons
                        name={'heart'}
                        size={16}
                        color={'#e53935'}
                    />
                </TouchableOpacity>
            </View>

            {/* Product Info */}
            <View style={styles.infoContainer}>
                <Text style={styles.productName} numberOfLines={2}>
                    {item.name}
                </Text>
                <Text style={styles.price}>${item.originalPrice?.toFixed(2)}</Text>

                {/* Add to Cart Button */}
                <TouchableOpacity onPress={() => addItem(item)} style={styles.addButton} activeOpacity={0.8}>
                    <Ionicons name="cart-outline" size={16} color="#ffffff" />
                    <Text style={styles.addButtonText}>Añadir</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: '#ffffff',
        borderRadius: 14,
        overflow: 'hidden',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    imageArea: {
        height: 150,
        position: 'relative',
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    heartButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#ffffff',
        borderRadius: 20,
        width: 30,
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
        elevation: 2,
    },
    infoContainer: {
        padding: 10,
        gap: 4,
    },
    category: {
        fontSize: 10,
        fontWeight: '600',
        color: '#888888',
        letterSpacing: 0.8,
    },
    productName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1a1a1a',
        lineHeight: 18,
    },
    price: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1a7a5e',
        marginTop: 2,
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1a7a5e',
        borderRadius: 10,
        paddingVertical: 10,
        marginTop: 6,
        gap: 6,
    },
    addButtonText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#ffffff',
    },
});
