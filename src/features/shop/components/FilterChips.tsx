import { ShopFilterChip } from '@/constants/mockData';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface FilterChipsProps {
    chips: ShopFilterChip[];
    activeChipId: string;
    onChipPress: (id: string) => void;
}

export default function FilterChips({ chips, activeChipId, onChipPress }: FilterChipsProps) {
    return (
        <View style={styles.wrapper}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {chips.map((chip) => {
                    const isActive = chip.id === activeChipId;
                    const isFiltersChip = chip.id === '1';

                    return (
                        <TouchableOpacity
                            key={chip.id}
                            activeOpacity={0.75}
                            onPress={() => onChipPress(chip.id)}
                            style={[
                                styles.chip,
                                isActive ? styles.chipActive : styles.chipInactive,
                            ]}
                        >
                            {isFiltersChip && (
                                <Ionicons
                                    name="options-outline"
                                    size={14}
                                    color={isActive ? '#ffffff' : '#333333'}
                                    style={styles.chipIcon}
                                />
                            )}
                            <Text
                                style={[
                                    styles.chipText,
                                    isActive ? styles.chipTextActive : styles.chipTextInactive,
                                ]}
                            >
                                {chip.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        backgroundColor: '#ffffff',
        paddingBottom: 12,
    },
    scrollContent: {
        paddingHorizontal: 16,
        gap: 8,
        flexDirection: 'row',
        alignItems: 'center',
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
    },
    chipActive: {
        backgroundColor: '#1a7a5e',
        borderColor: '#1a7a5e',
    },
    chipInactive: {
        backgroundColor: '#ffffff',
        borderColor: '#d8d8d8',
    },
    chipIcon: {
        marginRight: 5,
    },
    chipText: {
        fontSize: 13,
        fontWeight: '600',
    },
    chipTextActive: {
        color: '#ffffff',
    },
    chipTextInactive: {
        color: '#444444',
    },
});
