import { useTheme } from '@/hooks/useTheme'
import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import React from 'react'
import { Pressable, StyleSheet } from 'react-native'

export default function ThemeToggle() {
    const { theme, mode, toggleTheme } = useTheme()

    const handleToggle = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
        toggleTheme()
    }

    return (
        <Pressable
            onPress={handleToggle}
            style={({ pressed }) => [
                styles.btn,
                {
                    backgroundColor: theme.surfaceAlt,
                    borderColor: theme.border,
                    opacity: pressed ? 0.7 : 1,
                },
            ]}
        >
            <Ionicons
                name={mode === 'dark' ? 'sunny' : 'moon'}
                size={16}
                color={theme.primary}
            />
        </Pressable>
    )
}

const styles = StyleSheet.create({
    btn: {
        width: 34,
        height: 34,
        borderRadius: 10,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
})
