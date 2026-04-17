import { useTheme } from '@/hooks/useTheme'
import { useNutrition } from '@/hooks/useNutrition'
import { ColorScheme } from '@/colors'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

interface ProgressBarProps {
    label: string
    current: number
    goal: number
    color: string
    unit: string
    theme: ColorScheme
}

function MacroProgressBar({ label, current, goal, color, unit, theme }: ProgressBarProps) {
    const pct = Math.min(current / goal, 1)
    const isOver = current > goal

    return (
        <View style={styles.barRow}>
            <View style={styles.barMeta}>
                <Text style={[styles.barLabel, { color: theme.text }]}>{label}</Text>
                <Text style={[styles.barValue, { color: isOver ? theme.alert : theme.text }]}>
                    {current}
                    <Text style={[styles.barGoal, { color: theme.textSecondary }]}>
                        /{goal}{unit}
                    </Text>
                </Text>
            </View>
            <View style={[styles.track, { backgroundColor: theme.surfaceAlt }]}>
                <View
                    style={[
                        styles.fill,
                        {
                            width: `${pct * 100}%` as any,
                            backgroundColor: isOver ? theme.alert : color,
                        },
                    ]}
                />
            </View>
        </View>
    )
}

export default function DailyProgress() {
    const { theme } = useTheme()
    const { totals, goals } = useNutrition()

    return (
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.title, { color: theme.textSecondary }]}>Macro Progress</Text>
            <MacroProgressBar label="Protein" current={totals.protein} goal={goals.protein} color="#4fc3f7" unit="g" theme={theme} />
            <MacroProgressBar label="Carbs"   current={totals.carbs}   goal={goals.carbs}   color="#ffd54f" unit="g" theme={theme} />
            <MacroProgressBar label="Fat"     current={totals.fat}     goal={goals.fat}     color="#ff7043" unit="g" theme={theme} />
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
    title: {
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        marginBottom: 2,
    },
    barRow: {
        gap: 6,
    },
    barMeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
    },
    barLabel: {
        fontSize: 13,
        fontWeight: '600',
    },
    barValue: {
        fontSize: 13,
        fontWeight: '700',
    },
    barGoal: {
        fontSize: 12,
        fontWeight: '400',
    },
    track: {
        height: 8,
        borderRadius: 4,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        borderRadius: 4,
    },
})
