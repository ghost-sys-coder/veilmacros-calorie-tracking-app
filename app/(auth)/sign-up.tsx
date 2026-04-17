import AuthInput from '@/components/auth/AuthInput'
import SocialAuthButtons from '@/components/auth/SocialAuthButtons'
import { useTheme } from '@/hooks/useTheme'
import { useSignUp } from '@clerk/expo'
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

type Step = 'register' | 'verify'

export default function SignUpPage() {
    const { theme } = useTheme()
    const { signUp, setActive, isLoaded } = useSignUp()
    const router = useRouter()

    const [step, setStep] = useState<Step>('register')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [otp, setOtp] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    // ── Step 1: Register ────────────────────────────────────────────────────
    const handleRegister = async () => {
        if (!isLoaded) return
        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }
        setError('')
        setLoading(true)

        try {
            await signUp.create({ emailAddress: email.trim(), password })
            await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })
            setStep('verify')
        } catch (err: any) {
            const message = err?.errors?.[0]?.longMessage ?? 'Registration failed. Please try again.'
            setError(message)
        } finally {
            setLoading(false)
        }
    }

    // ── Step 2: Verify OTP ──────────────────────────────────────────────────
    const handleVerify = async () => {
        if (!isLoaded) return
        setError('')
        setLoading(true)

        try {
            const result = await signUp.attemptEmailAddressVerification({ code: otp.trim() })
            if (result.status === 'complete') {
                await setActive({ session: result.createdSessionId })
                router.replace('/(tabs)')
            }
        } catch (err: any) {
            const message = err?.errors?.[0]?.longMessage ?? 'Invalid code. Please try again.'
            setError(message)
        } finally {
            setLoading(false)
        }
    }

    // ── Register form ───────────────────────────────────────────────────────
    const registerReady = email.length > 0 && password.length > 0 && confirmPassword.length > 0

    if (step === 'verify') {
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
                        <View style={styles.header}>
                            <Text style={[styles.title, { color: theme.text }]}>Check your email</Text>
                            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                                We sent a 6-digit code to{' '}
                                <Text style={{ color: theme.primary, fontWeight: '600' }}>{email}</Text>
                            </Text>
                        </View>

                        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                            <AuthInput
                                label="Verification Code"
                                placeholder="Enter 6-digit code"
                                keyboardType="number-pad"
                                maxLength={6}
                                value={otp}
                                onChangeText={setOtp}
                                error={error || undefined}
                            />

                            <Pressable
                                onPress={handleVerify}
                                disabled={loading || otp.length < 6}
                                style={({ pressed }) => [
                                    styles.submitBtn,
                                    {
                                        backgroundColor: theme.primary,
                                        opacity: loading || otp.length < 6 ? 0.6 : pressed ? 0.85 : 1,
                                    },
                                ]}
                            >
                                {loading ? (
                                    <ActivityIndicator color={theme.background} />
                                ) : (
                                    <Text style={[styles.submitLabel, { color: theme.background }]}>
                                        Verify Email
                                    </Text>
                                )}
                            </Pressable>
                        </View>

                        <Pressable onPress={() => { setStep('register'); setError(''); setOtp('') }}>
                            <Text style={[styles.backLink, { color: theme.textSecondary }]}>
                                ← Back to registration
                            </Text>
                        </Pressable>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        )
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
                        <Text style={[styles.title, { color: theme.text }]}>Create account</Text>
                        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                            Start tracking your nutrition today
                        </Text>
                    </View>

                    {/* Form */}
                    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                        <AuthInput
                            label="Email"
                            placeholder="you@example.com"
                            keyboardType="email-address"
                            value={email}
                            onChangeText={(t) => { setEmail(t); setError('') }}
                        />
                        <AuthInput
                            label="Password"
                            placeholder="Create a password"
                            secureTextEntry
                            secureToggle
                            value={password}
                            onChangeText={(t) => { setPassword(t); setError('') }}
                        />
                        <AuthInput
                            label="Confirm Password"
                            placeholder="Repeat your password"
                            secureTextEntry
                            secureToggle
                            value={confirmPassword}
                            onChangeText={(t) => { setConfirmPassword(t); setError('') }}
                            error={error || undefined}
                        />

                        <Pressable
                            onPress={handleRegister}
                            disabled={loading || !registerReady}
                            style={({ pressed }) => [
                                styles.submitBtn,
                                {
                                    backgroundColor: theme.primary,
                                    opacity: loading || !registerReady ? 0.6 : pressed ? 0.85 : 1,
                                },
                            ]}
                        >
                            {loading ? (
                                <ActivityIndicator color={theme.background} />
                            ) : (
                                <Text style={[styles.submitLabel, { color: theme.background }]}>
                                    Create Account
                                </Text>
                            )}
                        </Pressable>
                    </View>

                    {/* Social */}
                    <SocialAuthButtons />

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={[styles.footerText, { color: theme.textSecondary }]}>
                            Already have an account?{' '}
                        </Text>
                        <Pressable onPress={() => router.push('/(auth)/sign-in')}>
                            <Text style={[styles.footerLink, { color: theme.primary }]}>
                                Sign In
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
    backLink: {
        textAlign: 'center',
        fontSize: 14,
        fontWeight: '500',
    },
})
