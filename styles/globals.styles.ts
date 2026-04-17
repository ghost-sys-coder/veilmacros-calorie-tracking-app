import { ColorScheme } from '@/colors'
import { StyleSheet } from 'react-native'

export const makeGlobalStyles = (theme: ColorScheme) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.background,
            paddingTop: 16,
            paddingHorizontal: 20,
        },
        title: {
            fontSize: 24,
            fontWeight: 'bold',
            color: theme.text,
        },
        sectionTitle: {
            fontSize: 20,
            fontWeight: '600',
            color: theme.textSecondary,
            marginTop: 30,
            marginBottom: 16,
        },
        empty: {
            color: theme.textSecondary,
            fontSize: 14,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        button: {
            backgroundColor: theme.primary,
            paddingVertical: 10,
            paddingHorizontal: 20,
            borderRadius: 8,
            color: theme.background,
            fontSize: 16,
            fontWeight: '600',
            width: 'auto',
        },
    })
