import { useContext } from 'react'
import { NutritionContext } from '@/context/NutritionContext'

export function useNutrition() {
    const ctx = useContext(NutritionContext)
    if (!ctx) throw new Error('useNutrition must be used within a NutritionProvider')
    return ctx
}
