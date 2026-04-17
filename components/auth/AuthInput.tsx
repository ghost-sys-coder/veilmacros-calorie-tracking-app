import { useTheme } from '@/hooks/useTheme'
import { Ionicons } from '@expo/vector-icons'
import React, { useState } from 'react'
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from 'react-native'

interface AuthInputProps extends TextInputProps {
    label: string
    error?: string
    secureToggle?: boolean
}

export default function AuthInput({ label, error, secureToggle, secureTextEntry, style, ...props }: AuthInputProps) {
    const { theme } = useTheme()
    const [focused, setFocused] = useState(false)
    const [hidden, setHidden] = useState(secureTextEntry ?? false)

    return (
        <View style={styles.wrapper}>
            <Text style={[styles.label, { color: theme.textSecondary }]}>{label}</Text>

            <View style={[
                styles.inputRow,
                {
                    backgroundColor: theme.surfaceAlt,
                    borderColor: focused ? theme.primary : error ? theme.alert : theme.border,
                },
            ]}>
                <TextInput
                    style={[styles.input, { color: theme.text }]}
                    placeholderTextColor={theme.textSecondary}
                    secureTextEntry={hidden}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    autoCapitalize="none"
                    {...props}
                />
                {secureToggle && (
                    <Pressable onPress={() => setHidden(prev => !prev)} style={styles.eyeBtn}>
                        <Ionicons
                            name={hidden ? 'eye-off' : 'eye'}
                            size={18}
                            color={theme.textSecondary}
                        />
                    </Pressable>
                )}
            </View>

            {error ? (
                <Text style={[styles.error, { color: theme.alert }]}>{error}</Text>
            ) : null}
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        gap: 6,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.7,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        borderWidth: 1.5,
        paddingHorizontal: 14,
        height: 52,
    },
    input: {
        flex: 1,
        fontSize: 15,
        fontWeight: '500',
    },
    eyeBtn: {
        paddingLeft: 10,
    },
    error: {
        fontSize: 12,
        fontWeight: '500',
    },
})
