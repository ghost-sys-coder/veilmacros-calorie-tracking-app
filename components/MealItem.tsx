import { useTheme } from '@/hooks/useTheme'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const MACRO_CONFIG = [
    { key: 'protein', label: 'Protein', color: '#4fc3f7', unit: 'g' },
    { key: 'carbs',   label: 'Carbs',   color: '#ffd54f', unit: 'g' },
    { key: 'fats',    label: 'Fats',    color: '#ff7043', unit: 'g' },
] as const

const MealItem: React.FC<{ meal: MealsData }> = ({ meal }) => {
    const { theme } = useTheme()
    const totalMacroGrams = meal.protein + meal.carbs + meal.fats

    return (
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            {/* Left accent stripe */}
            <View style={[styles.accentStripe, { backgroundColor: theme.primary }]} />

            <View style={styles.body}>
                {/* Top row: name + timestamp */}
                <View style={styles.topRow}>
                    <Text style={[styles.mealName, { color: theme.text }]} numberOfLines={1}>
                        {meal.name}
                    </Text>
                    <View style={[styles.timestampBadge, {
                        backgroundColor: theme.primary + '18',
                        borderColor: theme.primary + '40',
                    }]}>
                        <Text style={[styles.timestampText, { color: theme.primary }]}>
                            {meal.timestamp}
                        </Text>
                    </View>
                </View>

                {/* Calorie row */}
                <View style={styles.calorieRow}>
                    <Text style={[styles.calorieValue, { color: theme.text }]}>{meal.calories}</Text>
                    <Text style={[styles.calorieLabel, { color: theme.textSecondary }]}>kcal</Text>
                </View>

                {/* Macro bar */}
                <View style={styles.macroBar}>
                    {MACRO_CONFIG.map(({ key, color }) => {
                        const value = meal[key]
                        const widthPct = totalMacroGrams > 0
                            ? `${Math.round((value / totalMacroGrams) * 100)}%`
                            : '33%'
                        return (
                            <View
                                key={key}
                                style={[styles.macroSegment, { backgroundColor: color, width: widthPct as any }]}
                            />
                        )
                    })}
                </View>

                {/* Macro pills */}
                <View style={styles.pillRow}>
                    {MACRO_CONFIG.map(({ key, label, color, unit }) => (
                        <View key={key} style={[styles.pill, {
                            borderColor: color + '55',
                            backgroundColor: color + '18',
                        }]}>
                            <View style={[styles.pillDot, { backgroundColor: color }]} />
                            <Text style={[styles.pillValue, { color }]}>{meal[key]}{unit}</Text>
                            <Text style={[styles.pillLabel, { color: theme.textSecondary }]}>{label}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    )
}

export default MealItem

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        borderRadius: 16,
        marginBottom: 12,
        overflow: 'hidden',
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 4,
    },
    accentStripe: {
        width: 4,
        borderTopLeftRadius: 16,
        borderBottomLeftRadius: 16,
    },
    body: {
        flex: 1,
        paddingHorizontal: 14,
        paddingVertical: 12,
        gap: 8,
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    mealName: {
        fontSize: 16,
        fontWeight: '700',
        flex: 1,
        marginRight: 8,
        letterSpacing: 0.2,
    },
    timestampBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 20,
        borderWidth: 1,
    },
    timestampText: {
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    calorieRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 4,
    },
    calorieValue: {
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: -0.5,
        lineHeight: 32,
    },
    calorieLabel: {
        fontSize: 13,
        fontWeight: '500',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    macroBar: {
        flexDirection: 'row',
        height: 4,
        borderRadius: 2,
        overflow: 'hidden',
        gap: 2,
    },
    macroSegment: {
        height: '100%',
        borderRadius: 2,
    },
    pillRow: {
        flexDirection: 'row',
        gap: 8,
    },
    pill: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 8,
        borderWidth: 1,
        gap: 5,
    },
    pillDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    pillValue: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.2,
    },
    pillLabel: {
        fontSize: 10,
        fontWeight: '500',
    },
})
