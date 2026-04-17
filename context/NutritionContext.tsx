import React, { createContext, useCallback, useMemo, useState } from 'react'

export interface MealEntry extends MealsData {}

export interface MacroGoals {
    calories: number
    protein: number
    carbs: number
    fat: number
}

export interface NutritionTotals {
    calories: number
    protein: number
    carbs: number
    fat: number
}

interface NutritionContextValue {
    meals: MealEntry[]
    goals: MacroGoals
    totals: NutritionTotals
    waterGlasses: number
    waterGoal: number
    streak: number
    addWaterGlass: () => void
    removeWaterGlass: () => void
}

export const NutritionContext = createContext<NutritionContextValue | null>(null)

const DEFAULT_MEALS: MealEntry[] = [
    { id: 1, name: 'Chicken Salad',    calories: 350, protein: 30, carbs: 20, fats: 10, timestamp: '08:00' },
    { id: 2, name: 'Grilled Salmon',   calories: 450, protein: 40, carbs: 0,  fats: 20, timestamp: '10:30' },
    { id: 3, name: 'Veggie Stir Fry',  calories: 300, protein: 10, carbs: 40, fats: 5,  timestamp: '13:00' },
    { id: 4, name: 'Beef Tacos',       calories: 500, protein: 35, carbs: 45, fats: 25, timestamp: '15:45' },
    { id: 5, name: 'Protein Smoothie', calories: 250, protein: 25, carbs: 30, fats: 5,  timestamp: '17:00' },
    { id: 6, name: 'Pasta Primavera',  calories: 400, protein: 15, carbs: 60, fats: 10, timestamp: '19:30' },
    { id: 7, name: 'Turkey Sandwich',  calories: 350, protein: 30, carbs: 40, fats: 10, timestamp: '21:00' },
]

const GOALS: MacroGoals = {
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 65,
}

export const NutritionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [meals] = useState<MealEntry[]>(DEFAULT_MEALS)
    const [waterGlasses, setWaterGlasses] = useState(3)

    const totals = useMemo<NutritionTotals>(() => ({
        calories: meals.reduce((sum, m) => sum + m.calories, 0),
        protein:  meals.reduce((sum, m) => sum + m.protein,  0),
        carbs:    meals.reduce((sum, m) => sum + m.carbs,    0),
        fat:      meals.reduce((sum, m) => sum + m.fats,     0),
    }), [meals])

    const addWaterGlass = useCallback(() => {
        setWaterGlasses(prev => Math.min(prev + 1, 8))
    }, [])

    const removeWaterGlass = useCallback(() => {
        setWaterGlasses(prev => Math.max(prev - 1, 0))
    }, [])

    const value = useMemo<NutritionContextValue>(() => ({
        meals,
        goals: GOALS,
        totals,
        waterGlasses,
        waterGoal: 8,
        streak: 7,
        addWaterGlass,
        removeWaterGlass,
    }), [meals, totals, waterGlasses, addWaterGlass, removeWaterGlass])

    return (
        <NutritionContext.Provider value={value}>
            {children}
        </NutritionContext.Provider>
    )
}
