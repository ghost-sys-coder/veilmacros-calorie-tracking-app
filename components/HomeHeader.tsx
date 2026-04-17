import { useTheme } from '@/hooks/useTheme'
import ThemeToggle from '@/components/ThemeToggle'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const HomeHeader = () => {
    const { theme } = useTheme()

    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    })

    return (
        <View style={styles.row}>
            <Text style={[styles.date, { color: theme.textSecondary }]}>{currentDate}</Text>
            <ThemeToggle />
        </View>
    )
}

export default HomeHeader

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 4,
        marginBottom: 24,
    },
    date: {
        fontSize: 14,
        fontWeight: '500',
    },
})
