import type { ReactNode } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Check, Plus } from 'lucide-react-native'

export const blue = '#254EE8'
export const ink = '#142341'
export const muted = '#596981'

export function Screen({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={s.frame}>{children}</View>
    </SafeAreaView>
  )
}

type ActionProps = { label: string; onPress: () => void; save?: boolean; disabled?: boolean }

export function Action({ label, onPress, save, disabled }: ActionProps) {
  const Icon = save ? Check : Plus
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [s.action, { opacity: disabled || pressed ? 0.65 : 1 }]}
    >
      <Icon size={22} color="white" />
      <Text style={{ color: 'white', fontWeight: '700', fontSize: 17 }}>{label}</Text>
    </Pressable>
  )
}

export const s = StyleSheet.create({
  frame: {
    flex: 1,
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { color: ink, fontWeight: '800', fontSize: 32, letterSpacing: -1.2 },
  label: { color: ink, fontSize: 16, fontWeight: '600' },
  body: { color: muted, fontSize: 15, lineHeight: 22 },
  card: { backgroundColor: 'white', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#DFE5EF' },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    padding: 17,
    backgroundColor: blue,
    borderRadius: 16,
    marginTop: 12,
  },
})
