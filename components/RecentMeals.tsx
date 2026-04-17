import { makeGlobalStyles } from '@/styles/globals.styles'
import { useNutrition } from '@/hooks/useNutrition'
import { useTheme } from '@/hooks/useTheme'
import React from 'react'
import { FlatList, Text } from 'react-native'
import MealItem from './MealItem'

interface RecentMealsProps {
    ListHeaderComponent?: React.ComponentType | React.ReactElement | null
}

const RecentMeals = ({ ListHeaderComponent }: RecentMealsProps) => {
    const { theme } = useTheme()
    const { meals } = useNutrition()
    const globalStyles = makeGlobalStyles(theme)

    return (
        <FlatList
            data={meals}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => <MealItem meal={item} />}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
                <>
                    {ListHeaderComponent}
                    <Text style={[globalStyles.sectionTitle, { marginTop: 8 }]}>Recent Meals</Text>
                </>
            }
        />
    )
}

export default RecentMeals
