import { LoadingScreen } from '@/components/loaders/AuthLoadingScreen'
import ThemeToggle from '@/components/ThemeToggle'
import { useTheme } from '@/hooks/useTheme'
import { useAuth } from '@clerk/expo'
import { Redirect, Stack } from 'expo-router'
import React from 'react'
import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const AuthLayout = () => {
    const { theme } = useTheme()
    const { isSignedIn, isLoaded } = useAuth()

    if (!isLoaded) return <LoadingScreen />
    if (isSignedIn) return <Redirect href="/(tabs)" />

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            {/* Theme toggle — floats top-right across all auth screens */}
            <SafeAreaView style={styles.toggleWrapper} pointerEvents="box-none">
                <View style={styles.toggleRow} pointerEvents="box-none">
                    <ThemeToggle />
                </View>
            </SafeAreaView>

            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: theme.background },
                    animation: 'slide_from_right',
                }}
            >
                <Stack.Screen name="sign-in" />
                <Stack.Screen name="sign-up" />
            </Stack>
        </View>
    )
}

export default AuthLayout

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    toggleWrapper: {
        position: 'absolute',
        top: 0,
        right: 0,
        zIndex: 10,
        pointerEvents: 'box-none',
    },
    toggleRow: {
        paddingTop: 8,
        paddingRight: 24,
        alignItems: 'flex-end',
    },
})
