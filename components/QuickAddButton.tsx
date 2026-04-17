import { useTheme } from '@/hooks/useTheme'
import { Ionicons } from '@expo/vector-icons'
import * as Haptics from 'expo-haptics'
import { useRouter } from 'expo-router'
import React from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'

export default function QuickAddButton() {
    const { theme } = useTheme()
    const router = useRouter()

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
        router.push('/(tabs)/addmeals')
    }

    return (
        <Pressable
            style={({ pressed }) => [
                styles.btn,
                {
                    backgroundColor: theme.primary,
                    shadowColor: theme.primary,
                },
                pressed && styles.pressed,
            ]}
            onPress={handlePress}
        >
            <Ionicons name="add-circle" size={18} color={theme.background} />
            <Text style={[styles.label, { color: theme.background }]}>Log a Meal</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 14,
        paddingVertical: 13,
        gap: 8,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 6,
    },
    pressed: {
        opacity: 0.85,
        transform: [{ scale: 0.98 }],
    },
    label: {
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
})
