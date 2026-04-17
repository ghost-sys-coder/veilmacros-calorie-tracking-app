import { useAuth } from '@clerk/expo'
import { Ionicons } from '@expo/vector-icons'
import { Redirect, Tabs } from 'expo-router'
import React from 'react'

import { LoadingScreen } from '@/components/loaders/AuthLoadingScreen'
import { useTheme } from '@/hooks/useTheme'



const TabsLayout = () => {
    const { theme } = useTheme()
    const { isLoaded, isSignedIn } = useAuth()

    if (!isLoaded) return <LoadingScreen />
    if (!isSignedIn) return <Redirect href="/(auth)/sign-in" />

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: theme.background,
                    borderTopColor: theme.border,
                },
                tabBarActiveTintColor: theme.primary,
                tabBarInactiveTintColor: theme.textSecondary,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home" color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="meals"
                options={{
                    title: 'Meals',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="restaurant" color={color} size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="addmeals"
                options={{
                    title: 'Add Meals',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="add-circle" color={color} size={size} />
                    ),
                }}
            />
        </Tabs>
    )
}

export default TabsLayout

