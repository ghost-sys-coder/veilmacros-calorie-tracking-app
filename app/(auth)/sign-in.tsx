import AuthInput from '@/components/auth/AuthInput'
import SocialAuthButtons from '@/components/auth/SocialAuthButtons'
import { useTheme } from '@/hooks/useTheme'
import { useSignIn } from '@clerk/expo'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function SignInPage() {
    const { theme } = useTheme()
    const { signIn, setActive, isLoaded } = useSignIn()
    const router = useRouter()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSignIn = async () => {
        if (!isLoaded) return
        setError('')
        setLoading(true)

        try {
            const result = await signIn.create({
                identifier: email.trim(),
                password,
            })

            if (result.status === 'complete') {
                await setActive({ session: result.createdSessionId })
                router.replace('/(tabs)')
            }
        } catch (err: any) {
            const message = err?.errors?.[0]?.longMessage ?? 'Sign in failed. Please try again.'
            setError(message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <SafeAreaView style={[styles.screen, { backgroundColor: theme.background }]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.flex}
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={[styles.title, { color: theme.text }]}>Welcome back</Text>
                        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                            Sign in to continue tracking your macros
                        </Text>
                    </View>

                    {/* Form */}
                    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                        <AuthInput
                            label="Email"
                            placeholder="you@example.com"
                            keyboardType="email-address"
                            value={email}
                            onChangeText={setEmail}
                        />
                        <AuthInput
                            label="Password"
                            placeholder="Enter your password"
                            secureTextEntry
                            secureToggle
                            value={password}
                            onChangeText={setPassword}
                            error={error || undefined}
                        />

                        {/* Submit */}
                        <Pressable
                            onPress={handleSignIn}
                            disabled={loading || !email || !password}
                            style={({ pressed }) => [
                                styles.submitBtn,
                                {
                                    backgroundColor: theme.primary,
                                    opacity: loading || !email || !password ? 0.6 : pressed ? 0.85 : 1,
                                },
                            ]}
                        >
                            {loading ? (
                                <ActivityIndicator color={theme.background} />
                            ) : (
                                <Text style={[styles.submitLabel, { color: theme.background }]}>
                                    Sign In
                                </Text>
                            )}
                        </Pressable>
                    </View>

                    {/* Social */}
                    <SocialAuthButtons />

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={[styles.footerText, { color: theme.textSecondary }]}>
                            Don't have an account?{' '}
                        </Text>
                        <Pressable onPress={() => router.push('/(auth)/sign-up')}>
                            <Text style={[styles.footerLink, { color: theme.primary }]}>
                                Register
                            </Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    flex: {
        flex: 1,
    },
    scroll: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 40,
        paddingBottom: 32,
        gap: 24,
    },
    header: {
        gap: 8,
    },
    title: {
        fontSize: 30,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 15,
        fontWeight: '400',
        lineHeight: 22,
    },
    card: {
        borderRadius: 16,
        borderWidth: 1,
        padding: 20,
        gap: 16,
    },
    submitBtn: {
        height: 52,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 4,
    },
    submitLabel: {
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 14,
    },
    footerLink: {
        fontSize: 14,
        fontWeight: '700',
    },
})
