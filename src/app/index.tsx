import { router } from 'expo-router'
import { CloudOff, MapPin, RefreshCw, Wifi } from 'lucide-react-native'
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native'
import { demo } from '../backend'
import { Storefront } from '../components/Storefront'
import { VisitCard } from '../components/VisitCard'
import { Action, blue, ink, s, Screen } from '../components/ui'
import { useVisits } from '../useVisits'
import { todaysVisits } from '../visits'

export default function Home() {
  const { visits, now, offline, busy, ready, error, refresh } = useVisits()
  const today = todaysVisits(visits, now)
  const pending = visits.filter((v) => !v.synced).length
  const Status = offline ? CloudOff : Wifi
  const color = offline ? '#A05219' : '#087654'

  return (
    <Screen>
      <View style={s.row}>
        <View style={{ backgroundColor: blue, padding: 8, borderRadius: 13 }}>
          <MapPin color="white" size={22} />
        </View>
        <Text style={[s.label, { flex: 1, fontSize: 21, fontWeight: '800' }]}>Visits</Text>
        <Status size={17} color={color} />
        <Text style={{ color, fontWeight: '600' }}>
          {offline ? 'Offline' : demo ? 'Demo mode' : 'Online'}
        </Text>
      </View>
      <Text style={[s.body, { marginTop: 26 }]}>
        {now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </Text>
      <View style={[s.row, { marginVertical: 8 }]}>
        <Text style={s.title}>Today’s visits</Text>
        <Text
          style={{
            color: blue,
            fontSize: 17,
            fontWeight: '700',
            backgroundColor: '#E5ECFF',
            paddingHorizontal: 11,
            paddingVertical: 5,
            borderRadius: 12,
          }}
        >
          {today.length}
        </Text>
      </View>
      {(error || offline || pending > 0) && (
        <View style={[s.row, { paddingVertical: 10 }]}>
          <Text style={[s.body, { flex: 1 }]}>
            {error
              ? 'Couldn’t load visits.'
              : offline
                ? pending
                  ? 'Saved on this device. Sync will resume online.'
                  : 'You can still log visits offline.'
                : busy
                  ? 'Syncing visits…'
                  : pending + ' waiting to sync'}
          </Text>
          {!busy && (!offline || error) && (
            <Pressable accessibilityRole="button" hitSlop={10} style={s.row} onPress={refresh}>
              <RefreshCw size={16} color={blue} />
              <Text style={{ color: blue, fontWeight: '600' }}>Retry</Text>
            </Pressable>
          )}
        </View>
      )}
      <FlatList
        data={today}
        renderItem={({ item }) => <VisitCard visit={item} />}
        contentContainerStyle={{ flexGrow: 1, paddingVertical: 10, gap: 12 }}
        ListEmptyComponent={
          error ? undefined : !ready ? (
            <ActivityIndicator />
          ) : (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 36 }}>
              <Storefront />
              <Text style={{ color: ink, fontSize: 22, fontWeight: '700', marginTop: 20 }}>
                No visits yet
              </Text>
              <Text style={[s.body, { textAlign: 'center', maxWidth: 260, marginTop: 7 }]}>
                Log your first shop visit today. You can save visits even when you’re offline.
              </Text>
            </View>
          )
        }
      />
      <Action label="Log visit" onPress={() => router.push('/new')} />
    </Screen>
  )
}
