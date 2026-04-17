import { useTheme } from '@/hooks/useTheme'
import { useOAuth } from '@clerk/expo'
import { Ionicons } from '@expo/vector-icons'
import * as WebBrowser from 'expo-web-browser'
import React, { useState } from 'react'
import {
    ActivityIndicator,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native'

WebBrowser.maybeCompleteAuthSession()

type OAuthStrategy = 'oauth_google' | 'oauth_apple'

interface SocialButtonProps {
    strategy: OAuthStrategy
    label: string
    icon: React.ReactNode
    disabled: boolean
    onPress: () => void
    loading: boolean
}

function SocialButton({ label, icon, disabled, onPress, loading }: SocialButtonProps) {
    const { theme } = useTheme()

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => [
                styles.btn,
                {
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                    opacity: disabled ? 0.6 : pressed ? 0.8 : 1,
                },
            ]}
        >
            {loading ? (
                <ActivityIndicator size="small" color={theme.primary} />
            ) : (
                icon
            )}
            <Text style={[styles.btnLabel, { color: theme.text }]}>{label}</Text>
        </Pressable>
    )
}

export default function SocialAuthButtons() {
    const { theme } = useTheme()
    const [loadingStrategy, setLoadingStrategy] = useState<OAuthStrategy | null>(null)

    const { startOAuthFlow: startGoogle } = useOAuth({ strategy: 'oauth_google' })
    const { startOAuthFlow: startApple } = useOAuth({ strategy: 'oauth_apple' })

    const handleOAuth = async (strategy: OAuthStrategy) => {
        try {
            setLoadingStrategy(strategy)
            const start = strategy === 'oauth_google' ? startGoogle : startApple
            const { createdSessionId, setActive } = await start()
            if (createdSessionId && setActive) {
                await setActive({ session: createdSessionId })
            }
        } catch (err) {
            console.error(`OAuth error [${strategy}]:`, err)
        } finally {
            setLoadingStrategy(null)
        }
    }

    const isLoading = loadingStrategy !== null

    return (
        <View style={styles.wrapper}>
            {/* Divider */}
            <View style={styles.dividerRow}>
                <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
                <Text style={[styles.dividerText, { color: theme.textSecondary }]}>
                    or continue with
                </Text>
                <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
            </View>

            {/* Google */}
            <SocialButton
                strategy="oauth_google"
                label="Continue with Google"
                icon={<Ionicons name="logo-google" size={18} color="#EA4335" />}
                disabled={isLoading}
                loading={loadingStrategy === 'oauth_google'}
                onPress={() => handleOAuth('oauth_google')}
            />

            {/* Apple — iOS only */}
            {Platform.OS === 'ios' && (
                <SocialButton
                    strategy="oauth_apple"
                    label="Continue with Apple"
                    icon={<Ionicons name="logo-apple" size={18} color={theme.text} />}
                    disabled={isLoading}
                    loading={loadingStrategy === 'oauth_apple'}
                    onPress={() => handleOAuth('oauth_apple')}
                />
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        gap: 12,
    },
    dividerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginVertical: 4,
    },
    dividerLine: {
        flex: 1,
        height: 1,
    },
    dividerText: {
        fontSize: 12,
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: 0.6,
    },
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        height: 52,
        borderRadius: 12,
        borderWidth: 1.5,
    },
    btnLabel: {
        fontSize: 15,
        fontWeight: '600',
        letterSpacing: 0.2,
    },
})
