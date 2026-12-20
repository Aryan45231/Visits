import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg'

export function Storefront() {
  return (
    <Svg width={208} height={150} viewBox="0 0 208 150">
      <Circle cx="104" cy="75" r="70" fill="#E6EDFF" />
      <Ellipse cx="104" cy="133" rx="90" ry="6" fill="#CFDBF9" />
      <Path
        d="M22 64h24m-12-12v24m133-48v14m-7-7h14"
        stroke="#98B3FF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Rect x="53" y="56" width="102" height="76" rx="5" fill="#FFF" stroke="#254BB7" strokeWidth="3" />
      <Rect x="66" y="84" width="41" height="31" rx="3" fill="#B9D8FF" stroke="#254BB7" strokeWidth="3" />
      <Path d="M73 101l10-10m-5 17l14-14" stroke="white" strokeWidth="4" strokeLinecap="round" />
      <Rect x="118" y="84" width="25" height="48" rx="2" fill="#507BF7" stroke="#254BB7" strokeWidth="3" />
      <Circle cx="125" cy="109" r="2" fill="white" />
      <Path d="M44 62L56 39Q57 36 61 36H147Q151 36 152 39L164 62Z" fill="#3865EF" />
      <Path d="M64 62l9-26h15l-4 26m20 0V36h16l4 26m20 0l-9-26h14l15 26" fill="#FFF" />
      {[44, 64, 84, 104, 124, 144].map((x, i) => (
        <Path key={x} d={`M${x} 62h20v3a10 10 0 0 1-20 0Z`} fill={i % 2 ? '#D1E1FF' : '#204BCF'} />
      ))}
      <Path d="M37 117q-20-4-17-20 16 1 17 20Q31 89 45 89q5 16-8 28" fill="#2BA584" />
      <Path d="M25 114h22l-3 18H28Z" fill="#FFA663" />
      <Path d="M170 117c-6-9-19-20-19-32a19 19 0 1 1 38 0c0 12-13 23-19 32" fill="#FF8056" />
      <Circle cx="170" cy="85" r="7" fill="white" />
    </Svg>
  )
}
