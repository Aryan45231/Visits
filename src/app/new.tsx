import { randomUUID } from 'expo-crypto'
import { router } from 'expo-router'
import { ArrowLeft, CalendarClock, ShoppingBag, Store, XCircle } from 'lucide-react-native'
import { useState } from 'react'
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native'
import { Action, blue, ink, muted, s, Screen } from '../components/ui'
import { saveVisit } from '../storage'
import { outcomes, type Entry } from '../visits'

const icons = {
  'Order placed': ShoppingBag,
  'Follow up': CalendarClock,
  'No order': XCircle,
  'Shop closed': Store,
}
const back = () => (router.canGoBack() ? router.back() : router.replace('/'))

export default function NewVisit() {
  const [shop, setShop] = useState('')
  const [outcome, setOutcome] = useState<Entry['outcome']>()
  const [note, setNote] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function save() {
    if (!shop.trim()) return setError('Enter a shop name.')
    if (!outcome) return setError('Choose a visit outcome.')
    setSaving(true)
    try {
      await saveVisit({
        id: randomUUID(),
        shop: shop.trim(),
        outcome,
        note: note.trim(),
        time: Date.now(),
        synced: false,
      })
      back()
    } catch {
      setError('Couldn’t save on this device. Check available storage and retry.')
      setSaving(false)
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Pressable
          accessibilityRole="button"
          disabled={saving}
          style={[s.row, { alignSelf: 'flex-start', paddingVertical: 10 }]}
          onPress={back}
        >
          <ArrowLeft size={20} color={blue} />
          <Text style={[s.label, { color: blue }]}>Visits</Text>
        </Pressable>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ gap: 12, paddingVertical: 14 }}
        >
          <Text style={[s.title, { marginBottom: 12 }]}>Log visit</Text>
          <Text style={s.label}>Shop name</Text>
          <TextInput
            accessibilityLabel="Shop name"
            style={[s.card, { color: ink, fontSize: 16 }]}
            placeholder="Enter shop name"
            placeholderTextColor={muted}
            maxLength={100}
            value={shop}
            onChangeText={(value) => {
              setShop(value)
              setError('')
            }}
            autoCapitalize="words"
          />
          <Text style={[s.label, { marginTop: 12 }]}>Outcome</Text>
          <View style={[s.row, { flexWrap: 'wrap' }]}>
            {outcomes.map((item) => {
              const Icon = icons[item]
              const selected = outcome === item
              return (
                <Pressable
                  key={item}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  onPress={() => {
                    setOutcome(item)
                    setError('')
                  }}
                  style={[
                    s.card,
                    { flexGrow: 1, flexBasis: '46%', gap: 10 },
                    selected && { backgroundColor: '#E9EFFF', borderColor: blue },
                  ]}
                >
                  <Icon color={selected ? blue : muted} size={22} />
                  <Text style={[s.label, { color: selected ? blue : ink }]}>{item}</Text>
                </Pressable>
              )
            })}
          </View>
          <Text style={[s.label, { marginTop: 12 }]}>
            Note <Text style={s.body}>(optional)</Text>
          </Text>
          <TextInput
            accessibilityLabel="Note"
            multiline
            maxLength={500}
            textAlignVertical="top"
            style={[s.card, { color: ink, fontSize: 16, minHeight: 110 }]}
            placeholder="Add details or next steps"
            placeholderTextColor={muted}
            value={note}
            onChangeText={setNote}
          />
          {!!error && (
            <Text accessibilityRole="alert" style={{ color: '#B32921' }}>
              {error}
            </Text>
          )}
        </ScrollView>
        <Action save label={saving ? 'Saving…' : 'Save visit'} disabled={saving} onPress={save} />
      </KeyboardAvoidingView>
    </Screen>
  )
}
