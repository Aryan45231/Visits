import { CloudCheck, CloudUpload, Store } from 'lucide-react-native'
import { Text, View } from 'react-native'
import type { Visit } from '../visits'
import { blue, muted, s } from './ui'

const colors = { 'Order placed': '#087654', 'Follow up': blue, 'No order': '#A05219', 'Shop closed': muted }

export function VisitCard({ visit }: { visit: Visit }) {
  const { shop, outcome, time, note, synced } = visit
  const Icon = synced ? CloudCheck : CloudUpload
  const color = synced ? '#087654' : '#A05219'
  return (
    <View style={[s.card, { gap: 12 }]}>
      <View style={s.row}>
        <View style={{ padding: 10, borderRadius: 12, backgroundColor: '#EDF2FF' }}>
          <Store color={blue} size={21} />
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={s.label}>{shop}</Text>
          <Text style={{ color: colors[outcome], fontWeight: '600' }}>{outcome}</Text>
        </View>
        <Text style={{ color: muted }}>
          {new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
      {!!note && <Text style={s.body}>{note}</Text>}
      <View style={s.row}>
        <Icon color={color} size={17} />
        <Text style={{ color }}>{synced ? 'Synced' : 'Pending sync'}</Text>
      </View>
    </View>
  )
}
