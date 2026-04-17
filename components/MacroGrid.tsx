import { useNutrition } from '@/hooks/useNutrition'
import { StyleSheet, View } from 'react-native'
import MacroCard from './MacroCard'

export default function MacroGrid() {
    const { totals, goals } = useNutrition()

    return (
        <View style={styles.grid}>
            <MacroCard label="Calories" value={String(totals.calories)}  goal={String(goals.calories)}  color="#ff6b6b" />
            <MacroCard label="Protein"  value={`${totals.protein}g`}     goal={`${goals.protein}g`}     color="#4ecdc4" />
            <MacroCard label="Carbs"    value={`${totals.carbs}g`}       goal={`${goals.carbs}g`}       color="#ffd93d" />
            <MacroCard label="Fat"      value={`${totals.fat}g`}         goal={`${goals.fat}g`}         color="#6bcb77" />
        </View>
    )
}

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
})
