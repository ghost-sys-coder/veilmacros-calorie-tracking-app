import { useTheme } from '@/hooks/useTheme'
import { useNutrition } from '@/hooks/useNutrition'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const STREAK_LABEL = (n: number) => {
    if (n >= 30) return 'Legendary'
    if (n >= 14) return 'On Fire'
    if (n >= 7)  return 'Consistent'
    if (n >= 3)  return 'Building'
    return 'Getting Started'
}

export default function StreakBadge() {
    const { theme } = useTheme()
    const { streak } = useNutrition()
    const label = STREAK_LABEL(streak)

    return (
        <View style={styles.badge}>
            <View style={styles.iconWrap}>
                <Ionicons name="flame" size={18} color="#ff7043" />
            </View>
            <View style={styles.textBlock}>
                <Text style={styles.streakCount}>
                    {streak}
                    <Text style={[styles.unit, { color: theme.textSecondary }]}> day streak</Text>
                </Text>
                <Text style={[styles.label, { color: theme.textSecondary }]}>{label}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,112,67,0.12)',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: 'rgba(255,112,67,0.25)',
        gap: 10,
        flex: 1,
    },
    iconWrap: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: 'rgba(255,112,67,0.18)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    textBlock: {
        gap: 1,
    },
    streakCount: {
        fontSize: 16,
        fontWeight: '800',
        color: '#ff7043',
        letterSpacing: -0.3,
    },
    unit: {
        fontSize: 13,
        fontWeight: '500',
    },
    label: {
        fontSize: 11,
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
})
