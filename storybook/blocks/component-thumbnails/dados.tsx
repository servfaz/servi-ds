import { Bar, Box, ChevronRight, Dot, Search, Stroke, Thumb } from "./parts"

function Tabela({
  x,
  y,
  w,
  rows,
  selected,
  inset = 12,
}: {
  x: number
  y: number
  w: number
  rows: number
  selected?: number
  /** Recuo da primeira coluna (maior quando há caixa de seleção). */
  inset?: number
}) {
  const linha = 20
  return (
    <>
      <Box x={x} y={y} w={w} h={20 + rows * linha} r={6} />
      <Box x={x + 0.5} y={y + 0.5} w={w - 1} h={19.5} r={5.5} tone="muted" />
      <Bar x={x + inset} y={y + 8} w={30} h={4} />
      <Bar x={x + w * 0.45} y={y + 8} w={26} h={4} />
      <Bar x={x + w * 0.75} y={y + 8} w={22} h={4} />
      {Array.from({ length: rows }, (_, i) => {
        const ry = y + 20 + i * linha
        return (
          <g key={i}>
            {i === selected && <Box x={x + 0.5} y={ry} w={w - 1} h={linha} r={0} tone="brandSoft" />}
            <Box x={x} y={ry} w={w} h={1} r={0} tone="soft" />
            <Bar x={x + inset} y={ry + 8} w={40} h={4} tone="line" />
            <Bar x={x + w * 0.45} y={ry + 8} w={30} h={4} tone="soft" />
            <Bar x={x + w * 0.75} y={ry + 8} w={20} h={4} tone="soft" />
          </g>
        )
      })}
    </>
  )
}

export function TableThumb() {
  return (
    <Thumb>
      <Tabela x={28} y={25} w={184} rows={5} />
    </Thumb>
  )
}

export function DataTableThumb() {
  return (
    <Thumb>
      <Box x={28} y={12} w={84} h={20} r={5} />
      <Search x={38} y={22} />
      <Bar x={48} y={19} w={40} h={5} tone="soft" />
      <Box x={118} y={12} w={42} h={20} r={5} />
      <Bar x={128} y={19} w={22} h={5} />
      <Tabela x={28} y={40} w={184} rows={4} selected={1} inset={24} />
      <Box x={33} y={68} w={10} h={10} r={2} tone="surface" />
      <Box x={33} y={88} w={10} h={10} r={2} tone="brand" />
      <Box x={33} y={108} w={10} h={10} r={2} tone="surface" />
      <Box x={33} y={128} w={10} h={10} r={2} tone="surface" />
    </Thumb>
  )
}

export function TableGroupThumb() {
  return (
    <Thumb>
      <Bar x={28} y={10} w={50} tone="ink" />
      <Box x={84} y={8} w={20} h={10} r={5} tone="muted" />
      <Tabela x={28} y={24} w={184} rows={2} />
      <Bar x={28} y={92} w={60} tone="ink" />
      <Box x={94} y={90} w={20} h={10} r={5} tone="muted" />
      <Tabela x={28} y={106} w={184} rows={1} />
    </Thumb>
  )
}

export function ChartThumb() {
  const barras = [46, 70, 54, 88, 62, 100, 78]
  return (
    <Thumb>
      {[40, 70, 100].map((y) => (
        <Box key={y} x={34} y={y} w={176} h={1} r={0} tone="soft" />
      ))}
      {barras.map((h, i) => (
        <Box key={i} x={42 + i * 24} y={124 - h} w={14} h={h} r={3} tone={i === 5 ? "brand" : "brandSoft"} />
      ))}
      <Box x={34} y={124} w={176} h={1.5} r={0} tone="line" />
    </Thumb>
  )
}

export function BadgeThumb() {
  return (
    <Thumb>
      <Box x={36} y={50} w={50} h={20} r={10} tone="brand" />
      <Bar x={48} y={57} w={26} tone="onBrand" />
      <Box x={94} y={50} w={56} h={20} r={10} tone="brandSoft" />
      <Bar x={106} y={57} w={32} tone="brand" />
      <Box x={158} y={50} w={46} h={20} r={10} />
      <Bar x={170} y={57} w={22} />
      <Box x={62} y={80} w={58} h={20} r={10} />
      <Dot cx={75} cy={90} r={3.5} tone="success" />
      <Bar x={84} y={87} w={26} />
      <Box x={128} y={80} w={50} h={20} r={10} tone="muted" />
      <Bar x={140} y={87} w={26} />
    </Thumb>
  )
}

function Pessoa({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      <Dot cx={cx} cy={cy} r={16} tone="surface" />
      <Dot cx={cx} cy={cy} r={15} tone="muted" />
      <Dot cx={cx} cy={cy - 4} r={5} tone="line" />
      <Stroke d={`M${cx - 8} ${cy + 10} Q${cx} ${cy + 1} ${cx + 8} ${cy + 10}`} tone="line" w={3} />
    </>
  )
}

export function AvatarThumb() {
  return (
    <Thumb>
      <Pessoa cx={78} cy={75} />
      <Pessoa cx={104} cy={75} />
      <Pessoa cx={130} cy={75} />
      <Dot cx={158} cy={75} r={16} tone="surface" />
      <Dot cx={158} cy={75} r={15} tone="brandSoft" />
      <Bar x={150} y={72} w={16} tone="brand" />
    </Thumb>
  )
}

function Tecla({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <>
      <Box x={x} y={y + 3} w={w} h={34} r={6} tone="muted" />
      <Box x={x} y={y} w={w} h={34} r={6} />
      <Bar x={x + w / 2 - 8} y={y + 14} w={16} />
    </>
  )
}

export function KbdThumb() {
  return (
    <Thumb>
      <Tecla x={62} y={56} w={48} />
      <Stroke d="M120 69 L120 79 M115 74 L125 74" tone="ink" w={1.5} />
      <Tecla x={132} y={56} w={40} />
    </Thumb>
  )
}

export function ItemThumb() {
  return (
    <Thumb>
      {[18, 60, 102].map((y, i) => (
        <g key={y}>
          <Box x={36} y={y} w={168} h={32} r={6} />
          <Box x={44} y={y + 7} w={18} h={18} r={4} tone={i === 0 ? "brandSoft" : "muted"} />
          <Bar x={70} y={y + 9} w={60} h={5} />
          <Bar x={70} y={y + 19} w={44} h={4} tone="soft" />
          <ChevronRight x={190} y={y + 16} />
        </g>
      ))}
    </Thumb>
  )
}

export function CardThumb() {
  return (
    <Thumb>
      <Box x={54} y={14} w={132} h={122} r={10} />
      <Bar x={66} y={28} w={60} />
      <Bar x={66} y={40} w={84} h={4} tone="soft" />
      <Dot cx={170} cy={32} r={6} tone="muted" />
      <Box x={66} y={54} w={108} h={46} r={6} tone="muted" />
      <Box x={66} y={110} w={44} h={16} r={4} />
      <Box x={130} y={110} w={44} h={16} r={4} tone="brand" />
    </Thumb>
  )
}

export function CarouselThumb() {
  return (
    <Thumb>
      <Box x={14} y={40} w={44} h={62} r={8} tone="muted" opacity={0.5} />
      <Box x={182} y={40} w={44} h={62} r={8} tone="muted" opacity={0.5} />
      <Box x={68} y={26} w={104} h={90} r={8} tone="muted" />
      <Dot cx={68} cy={71} r={11} tone="surface" />
      <Stroke d="M70 66 L65 71 L70 76" tone="ink" w={1.5} />
      <Dot cx={172} cy={71} r={11} tone="surface" />
      <ChevronRight x={173} y={71} />
      <Bar x={102} y={128} w={14} h={5} tone="brand" />
      <Dot cx={126} cy={130.5} r={2.5} tone="line" />
      <Dot cx={136} cy={130.5} r={2.5} tone="line" />
    </Thumb>
  )
}

export function FilterCardThumb() {
  return (
    <Thumb>
      <Box x={22} y={40} w={92} h={70} r={10} tone="focus" />
      <Box x={23} y={41} w={90} h={68} r={9} tone="focus" />
      <Bar x={34} y={52} w={40} h={5} tone="soft" />
      <Box x={94} y={50} w={10} h={10} r={3} tone="line" />
      <Bar x={34} y={70} w={28} h={12} tone="line" />
      <Bar x={34} y={94} w={56} h={4} tone="soft" />
      <Box x={126} y={40} w={92} h={70} r={10} />
      <Bar x={138} y={52} w={40} h={5} tone="soft" />
      <Box x={198} y={50} w={10} h={10} r={3} tone="line" />
      <Bar x={138} y={70} w={20} h={12} tone="line" />
      <Bar x={138} y={94} w={56} h={4} tone="soft" />
    </Thumb>
  )
}

export function ProductThumbnailThumb() {
  return (
    <Thumb>
      <Box x={30} y={59} w={32} h={32} r={6} tone="muted" />
      <Box x={76} y={51} w={48} h={48} r={6} tone="muted" />
      <Box x={138} y={27} w={96} h={96} r={8} tone="muted" />
      <Dot cx={164} cy={54} r={7} tone="line" />
      <Stroke d="M146 112 L172 84 L190 102 L204 88 L226 112" tone="ink" w={2} />
      <Stroke d="M84 90 L96 76 L104 84 L110 78 L118 90" tone="ink" w={1.5} />
      <Stroke d="M36 84 L44 75 L49 80 L52 77 L57 84" tone="ink" w={1.25} />
    </Thumb>
  )
}

export function ProfileThumb() {
  return (
    <Thumb>
      <Box x={70} y={12} w={100} h={126} r={8} />
      <Box x={70.5} y={12.5} w={99} h={34} r={7.5} tone="brand" />
      <Box x={70.5} y={36} w={99} h={10.5} r={0} tone="brand" />
      <Dot cx={90} cy={48} r={15} tone="muted" />
      <Dot cx={90} cy={48} r={11} tone="line" />
      <Dot cx={100} cy={58} r={3.5} tone="brandSoft" />
      <Bar x={80} y={74} w={44} h={6} tone="line" />
      <Bar x={80} y={86} w={62} h={4} tone="soft" />
      <Box x={80} y={98} w={80} h={30} r={4} />
      <Dot cx={90} cy={108} r={3} tone="soft" />
      <Bar x={98} y={106} w={34} h={4} tone="soft" />
      <Dot cx={90} cy={120} r={3} tone="soft" />
      <Bar x={98} y={118} w={42} h={4} tone="soft" />
    </Thumb>
  )
}

export function LimitMeterThumb() {
  return (
    <Thumb>
      <Bar x={142} y={40} w={24} h={5} tone="line" />
      <Box x={24} y={54} w={192} h={12} r={6} tone="muted" />
      <Box x={24} y={54} w={70} h={12} r={6} tone="soft" />
      <Box x={84} y={54} w={84} h={12} r={0} tone="brand" />
      <Box x={168} y={54} w={36} h={12} r={0} tone="dashed" />
      <Box x={168} y={50} w={2.5} h={20} r={1} tone="ink" />
      <Dot cx={28} cy={88} r={3} tone="soft" />
      <Bar x={36} y={85} w={50} h={5} tone="soft" />
      <Bar x={178} y={85} w={38} h={5} tone="line" />
      <Dot cx={28} cy={104} r={3} tone="brand" />
      <Bar x={36} y={101} w={60} h={5} tone="soft" />
      <Bar x={178} y={101} w={38} h={5} tone="line" />
      <Dot cx={28} cy={120} r={3} tone="dashed" />
      <Bar x={36} y={117} w={44} h={5} tone="soft" />
      <Bar x={178} y={117} w={38} h={5} tone="line" />
    </Thumb>
  )
}

export function StatusTimelineThumb() {
  return (
    <Thumb>
      <Box x={69} y={34} w={2} h={34} r={0} tone="brand" />
      <Box x={69} y={70} w={2} h={44} r={0} tone="soft" />
      <Dot cx={70} cy={30} r={9} tone="brand" />
      <Stroke d="M66 30 L69 33 L74 27" tone="onBrand" w={1.75} />
      <Dot cx={70} cy={64} r={9} tone="brand" />
      <Stroke d="M66 64 L69 67 L74 61" tone="onBrand" w={1.75} />
      <Dot cx={70} cy={98} r={9} tone="focus" />
      <Dot cx={70} cy={98} r={4} tone="brand" />
      <Dot cx={70} cy={128} r={9} tone="surface" />
      <Bar x={90} y={27} w={70} />
      <Bar x={90} y={61} w={84} />
      <Bar x={90} y={95} w={64} />
      <Bar x={90} y={125} w={76} tone="soft" />
    </Thumb>
  )
}

export function ActivityFeedThumb() {
  return (
    <Thumb>
      <Box x={47.5} y={44} w={1} h={22} r={0} tone="soft" />
      <Box x={47.5} y={84} w={1} h={22} r={0} tone="soft" />
      <Dot cx={48} cy={32} r={12} tone="muted" />
      <Box x={42} y={26} w={12} h={12} r={2} tone="line" />
      <Dot cx={48} cy={74} r={12} tone="muted" />
      <Box x={42} y={68} w={12} h={12} r={2} tone="line" />
      <Dot cx={48} cy={116} r={12} tone="muted" />
      <Box x={42} y={110} w={12} h={12} r={2} tone="line" />
      <Bar x={70} y={26} w={56} />
      <Bar x={130} y={26} w={44} tone="soft" />
      <Bar x={70} y={36} w={40} h={4} tone="soft" />
      <Bar x={70} y={68} w={60} />
      <Box x={134} y={65} w={40} h={12} r={6} tone="brandSoft" />
      <Bar x={70} y={78} w={48} h={4} tone="soft" />
      <Bar x={70} y={110} w={50} />
      <Bar x={124} y={110} w={56} tone="soft" />
      <Bar x={70} y={120} w={36} h={4} tone="soft" />
    </Thumb>
  )
}
