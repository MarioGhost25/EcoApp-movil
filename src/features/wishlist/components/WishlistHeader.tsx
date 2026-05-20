import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WishlistHeader() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mi Lista de Deseos</Text>
            <TouchableOpacity style={styles.cartButton} activeOpacity={0.7}>
                <Ionicons name="cart-outline" size={26} color="#1a7a5e" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
        backgroundColor: '#ffffff',
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: '#1a7a5e',
    },
    cartButton: {
        padding: 4,
    },
});
