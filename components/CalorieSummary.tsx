import { useTheme } from '@/hooks/useTheme'
import { useNutrition } from '@/hooks/useNutrition'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function CalorieSummary() {
    const { theme } = useTheme()
    const { totals, goals } = useNutrition()

    const remaining = goals.calories - totals.calories
    const isOver = remaining < 0
    const pct = Math.min(totals.calories / goals.calories, 1)

    return (
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            {/* Text row */}
            <View style={styles.row}>
                <View>
                    <Text style={[styles.consumed, { color: theme.text }]}>
                        {totals.calories.toLocaleString()}
                    </Text>
                    <Text style={[styles.subLabel, { color: theme.textSecondary }]}>consumed</Text>
                </View>

                <View style={[styles.divider, { backgroundColor: theme.border }]} />

                <View style={styles.centerBlock}>
                    <Text style={[styles.remaining, isOver && { color: theme.alert }]}>
                        {Math.abs(remaining).toLocaleString()}
                    </Text>
                    <Text style={[styles.subLabel, { color: theme.textSecondary }]}>
                        {isOver ? 'over goal' : 'remaining'}
                    </Text>
                </View>

                <View style={[styles.divider, { backgroundColor: theme.border }]} />

                <View style={styles.rightBlock}>
                    <Text style={[styles.goal, { color: theme.textSecondary }]}>
                        {goals.calories.toLocaleString()}
                    </Text>
                    <Text style={[styles.subLabel, { color: theme.textSecondary }]}>goal</Text>
                </View>
            </View>

            {/* Progress bar */}
            <View style={[styles.barTrack, { backgroundColor: theme.surfaceAlt }]}>
                <View
                    style={[
                        styles.barFill,
                        {
                            width: `${pct * 100}%` as any,
                            backgroundColor: isOver ? theme.alert : theme.primary,
                        },
                    ]}
                />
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
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    consumed: {
        fontSize: 22,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    remaining: {
        fontSize: 22,
        fontWeight: '800',
        color: '#4fc3f7',
        letterSpacing: -0.5,
        textAlign: 'center',
    },
    goal: {
        fontSize: 22,
        fontWeight: '800',
        letterSpacing: -0.5,
        textAlign: 'right',
    },
    subLabel: {
        fontSize: 11,
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: 0.6,
        marginTop: 2,
    },
    divider: {
        width: 1,
        height: 32,
    },
    centerBlock: {
        alignItems: 'center',
    },
    rightBlock: {
        alignItems: 'flex-end',
    },
    barTrack: {
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        borderRadius: 3,
    },
})
