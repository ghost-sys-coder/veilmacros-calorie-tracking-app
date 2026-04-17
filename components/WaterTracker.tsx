import { useTheme } from '@/hooks/useTheme'
import { useNutrition } from '@/hooks/useNutrition'
import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

const WATER_COLOR = '#4fc3f7'

function GlassIcon({ filled, theme }: { filled: boolean; theme: any }) {
    return (
        <View style={[
            styles.glass,
            { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
            filled && styles.glassFilled,
        ]}>
            <Ionicons
                name="water"
                size={14}
                color={filled ? WATER_COLOR : theme.textSecondary}
            />
        </View>
    )
}

export default function WaterTracker() {
    const { theme } = useTheme()
    const { waterGlasses, waterGoal, addWaterGlass, removeWaterGlass } = useNutrition()

    const handleAdd = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
        addWaterGlass()
    }

    const handleRemove = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
        removeWaterGlass()
    }

    return (
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.titleRow}>
                    <Ionicons name="water" size={16} color={WATER_COLOR} />
                    <Text style={[styles.title, { color: theme.textSecondary }]}>Water</Text>
                </View>
                <Text style={styles.count}>
                    <Text style={styles.countValue}>{waterGlasses}</Text>
                    <Text style={[styles.countGoal, { color: theme.textSecondary }]}> / {waterGoal} glasses</Text>
                </Text>
            </View>

            {/* Glass indicators */}
            <View style={styles.glassRow}>
                {Array.from({ length: waterGoal }).map((_, i) => (
                    <GlassIcon key={i} filled={i < waterGlasses} theme={theme} />
                ))}
            </View>

            {/* Controls */}
            <View style={styles.controls}>
                <Pressable
                    style={({ pressed }) => [
                        styles.btn,
                        styles.btnMinus,
                        { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
                        pressed && styles.btnPressed,
                    ]}
                    onPress={handleRemove}
                    disabled={waterGlasses === 0}
                >
                    <Ionicons
                        name="remove"
                        size={16}
                        color={waterGlasses === 0 ? theme.textSecondary : WATER_COLOR}
                    />
                </Pressable>

                <Text style={[styles.progressText, { color: theme.textSecondary }]}>
                    {Math.round((waterGlasses / waterGoal) * 100)}% of daily goal
                </Text>

                <Pressable
                    style={({ pressed }) => [
                        styles.btn,
                        styles.btnPlus,
                        pressed && styles.btnPressed,
                    ]}
                    onPress={handleAdd}
                    disabled={waterGlasses === waterGoal}
                >
                    <Ionicons
                        name="add"
                        size={16}
                        color={waterGlasses === waterGoal ? theme.textSecondary : '#fff'}
                    />
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 16,
        padding: 16,
        gap: 12,
        borderWidth: 1,
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    title: {
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    count: {
        fontSize: 13,
    },
    countValue: {
        fontWeight: '700',
        color: WATER_COLOR,
        fontSize: 14,
    },
    countGoal: {
        fontSize: 12,
    },
    glassRow: {
        flexDirection: 'row',
        gap: 6,
        flexWrap: 'wrap',
    },
    glass: {
        width: 28,
        height: 28,
        borderRadius: 6,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    glassFilled: {
        backgroundColor: 'rgba(79,195,247,0.18)',
        borderColor: 'rgba(79,195,247,0.45)',
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    btn: {
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnMinus: {
        borderWidth: 1,
    },
    btnPlus: {
        backgroundColor: WATER_COLOR,
    },
    btnPressed: {
        opacity: 0.7,
    },
    progressText: {
        fontSize: 11,
        fontWeight: '500',
    },
})
