import { useTheme } from '@/hooks/useTheme'
import { StyleSheet, Text, View } from 'react-native'

type MacroCardProps = {
  label: string
  value: string
  goal: string
  color: string
}

export default function MacroCard({ label, value, goal, color }: MacroCardProps) {
  const { theme } = useTheme()

  return (
    <View style={[styles.card, { backgroundColor: theme.surfaceAlt, borderLeftColor: color }]}>
      <Text style={[styles.label, { color: theme.textSecondary }]}>{label}</Text>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.goal, { color: theme.textSecondary }]}>/ {goal}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    width: '47%',
    borderLeftWidth: 4,
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 4,
  },
  goal: {
    fontSize: 14,
    marginTop: 2,
  },
})
