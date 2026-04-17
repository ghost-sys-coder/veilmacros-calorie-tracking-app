import { Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import CalorieSummary from '@/components/CalorieSummary'
import DailyProgress from '@/components/DailyProgress'
import HomeHeader from '@/components/HomeHeader'
import MacroGrid from '@/components/MacroGrid'
import QuickAddButton from '@/components/QuickAddButton'
import RecentMeals from '@/components/RecentMeals'
import StreakBadge from '@/components/StreakBadge'
import WaterTracker from '@/components/WaterTracker'
import { NutritionProvider } from '@/context/NutritionContext'
import { useTheme } from '@/hooks/useTheme'
import { makeGlobalStyles } from '@/styles/globals.styles'

function HomeContent() {
    const { theme } = useTheme()
    const globalStyles = makeGlobalStyles(theme)

    const header = (
        <>
            <Text style={globalStyles.title}>VeilMacros</Text>
            <HomeHeader />
            <MacroGrid />

            <View style={{ height: 16 }} />
            <CalorieSummary />

            <View style={{ height: 12 }} />
            <View style={{ flexDirection: 'row', gap: 12 }}>
                <StreakBadge />
                <WaterTracker />
            </View>

            <View style={{ height: 12 }} />
            <DailyProgress />

            <View style={{ height: 12 }} />
            <QuickAddButton />
        </>
    )

    return (
        <SafeAreaView style={globalStyles.container}>
            <RecentMeals ListHeaderComponent={header} />
        </SafeAreaView>
    )
}

export default function HomeScreen() {
    return (
        <NutritionProvider>
            <HomeContent />
        </NutritionProvider>
    )
}
