import { ProductShop } from '@/features/shop/types';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const PRODUCT_ICON_MAP: Record<string, { icon: string; tint: string }> = {
    '1': { icon: 'walk-outline', tint: '#cc3333' },
    '2': { icon: 'watch-outline', tint: '#cccccc' },
    '3': { icon: 'headset-outline', tint: '#555555' },
    '4': { icon: 'volume-high-outline', tint: '#cccc00' },
};

interface ShopProductCardProps {
    product: ProductShop;
    isLiked: boolean;
    onWishlistToggle: (product: ProductShop) => void;
    onAddToCart: (product: ProductShop) => void;
}

export default function ShopProductCard({
    product,
    isLiked,
    onWishlistToggle,
    onAddToCart,
}: ShopProductCardProps) {
    const iconData = PRODUCT_ICON_MAP[product.id] ?? { icon: 'cube-outline', tint: '#888888' };

    return (
        <View style={styles.card}>
            {/* Image Area */}
            <View style={styles.imageArea}>
                {product.images?.length > 0 ? (
                    <Image
                        source={{ uri: product.images[0] }}
                        style={StyleSheet.absoluteFillObject}
                        resizeMode="cover"
                    />
                ) : (
                    <Ionicons
                        name={iconData.icon as any}
                        size={56}
                        color={iconData.tint}
                        style={styles.productIcon}
                    />
                )}

                {/* Wishlist Heart Button */}
                <TouchableOpacity
                    style={styles.heartButton}
                    activeOpacity={0.7}
                    onPress={() => onWishlistToggle(product)}
                >
                    <Ionicons
                        name={isLiked ? 'heart' : 'heart-outline'}
                        size={16}
                        color={isLiked ? '#e53935' : '#888888'}
                    />
                </TouchableOpacity>
            </View>

            {/* Product Info */}
            <View style={styles.infoContainer}>
                <Text style={styles.productName} numberOfLines={1}>
                    {product.name}
                </Text>
                <Text style={styles.productSubtitle} numberOfLines={1}>
                    {product.description}
                </Text>

                <View style={styles.priceRow}>
                    <Text style={styles.price}>${product?.originalPrice?.toFixed(2)}</Text>
                    <TouchableOpacity
                        onPress={() => onAddToCart(product)}
                        style={styles.addToCartButton}
                        activeOpacity={0.8}
                    >
                        <Ionicons name="cart-outline" size={16} color="#ffffff" />
                    </TouchableOpacity>
                </View>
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
        height: 140,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    productIcon: {
        opacity: 0.9,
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
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    infoContainer: {
        padding: 10,
        gap: 2,
    },
    productName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1a1a1a',
        lineHeight: 18,
    },
    productSubtitle: {
        fontSize: 11,
        color: '#888888',
        fontWeight: '400',
        marginTop: 1,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 8,
    },
    price: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1a7a5e',
    },
    addToCartButton: {
        backgroundColor: '#1a7a5e',
        borderRadius: 8,
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
