import { useTheme } from '@/hooks/useTheme'
import React, { useEffect } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated'


export function LoadingScreen() {
    const { theme } = useTheme()
    const rotation = useSharedValue(0)

    useEffect(() => {
        rotation.value = withRepeat(
            withTiming(360, { duration: 900, easing: Easing.linear }),
            -1,
            false
        )
    }, [])

    const spinStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
    }))

    return (
        <View style={[styles.screen, { backgroundColor: theme.background }]}>
            <Text style={[styles.appName, { color: theme.text }]}>VeilMacros</Text>

            <View style={styles.spinnerWrap}>
                {/* Static background ring */}
                <View style={[styles.ringTrack, { borderColor: theme.border }]} />
                {/* Animated arc */}
                <Animated.View
                    style={[styles.ringFill, { borderTopColor: theme.primary }, spinStyle]}
                />
            </View>

            <Text style={[styles.status, { color: theme.textSecondary }]}>
                Checking your session…
            </Text>
        </View>
    )
}

const RING_SIZE = 56
const RING_THICKNESS = 3

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
    },
    appName: {
        fontSize: 28,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    spinnerWrap: {
        width: RING_SIZE,
        height: RING_SIZE,
        alignItems: 'center',
        justifyContent: 'center',
    },
    ringTrack: {
        position: 'absolute',
        width: RING_SIZE,
        height: RING_SIZE,
        borderRadius: RING_SIZE / 2,
        borderWidth: RING_THICKNESS,
    },
    ringFill: {
        position: 'absolute',
        width: RING_SIZE,
        height: RING_SIZE,
        borderRadius: RING_SIZE / 2,
        borderWidth: RING_THICKNESS,
        borderColor: 'transparent',
    },
    status: {
        fontSize: 12,
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
})