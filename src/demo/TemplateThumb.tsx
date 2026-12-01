import type { PageId } from './pages'

interface ShapeProps {
  x: number
  y: number
  w: number
  h?: number
}

const Line = ({ x, y, w, h = 4 }: ShapeProps) => <rect className="shoji-thumb__line" x={x} y={y} width={w} height={h} rx={1} />
const Box = ({ x, y, w, h = 9 }: ShapeProps) => <rect className="shoji-thumb__box" x={x} y={y} width={w} height={h} rx={1.5} />
const Accent = ({ x, y, w, h = 8 }: ShapeProps) => <rect className="shoji-thumb__accent" x={x} y={y} width={w} height={h} rx={1.5} />

function Shapes({ id }: { id: PageId }) {
  switch (id) {
    case 'signin':
      return (
        <>
          <Box x={48} y={10} w={64} h={76} />
          <Line x={58} y={20} w={30} h={5} />
          <Line x={58} y={32} w={16} h={3} />
          <Box x={58} y={38} w={44} h={9} />
          <Line x={58} y={52} w={16} h={3} />
          <Box x={58} y={58} w={44} h={9} />
          <Accent x={58} y={72} w={44} />
        </>
      )
    case 'signup':
      return (
        <>
          <Box x={48} y={6} w={64} h={84} />
          <Line x={58} y={14} w={30} h={5} />
          <Line x={58} y={24} w={16} h={3} />
          <Box x={58} y={29} w={44} h={8} />
          <Line x={58} y={40} w={16} h={3} />
          <Box x={58} y={45} w={44} h={8} />
          <Line x={58} y={56} w={16} h={3} />
          <Box x={58} y={61} w={44} h={8} />
          <Accent x={58} y={76} w={44} />
        </>
      )
    case 'settings':
      return (
        <>
          <Line x={12} y={10} w={40} h={6} />
          <Line x={12} y={24} w={22} h={3} />
          <Line x={40} y={24} w={22} h={3} />
          <Line x={68} y={24} w={22} h={3} />
          <Accent x={12} y={30} w={22} h={1.5} />
          {[40, 56, 72].map((y) => (
            <g key={y}>
              <Line x={12} y={y} w={60} h={3} />
              <Line x={12} y={y + 7} w={90} h={3} />
              <Box x={124} y={y} w={24} h={8} />
            </g>
          ))}
        </>
      )
    case 'onboarding':
      return (
        <>
          <circle className="shoji-thumb__accent" cx={20} cy={14} r={4} />
          <Line x={26} y={13} w={26} h={2} />
          <circle className="shoji-thumb__box" cx={58} cy={14} r={4} />
          <Line x={64} y={13} w={26} h={2} />
          <circle className="shoji-thumb__box" cx={96} cy={14} r={4} />
          <Box x={12} y={28} w={136} h={58} />
          <Line x={20} y={36} w={16} h={3} />
          <Box x={20} y={42} w={120} h={8} />
          <Line x={20} y={54} w={16} h={3} />
          <Box x={20} y={60} w={120} h={8} />
          <Accent x={108} y={74} w={32} h={7} />
        </>
      )
    case 'dashboard':
      return (
        <>
          <rect className="shoji-thumb__box" x={0} y={0} width={30} height={96} />
          <Line x={8} y={12} w={14} h={3} />
          <Line x={8} y={24} w={14} h={3} />
          <Line x={8} y={36} w={14} h={3} />
          <Box x={38} y={10} w={36} h={22} />
          <Box x={78} y={10} w={36} h={22} />
          <Box x={118} y={10} w={36} h={22} />
          <Line x={42} y={15} w={14} h={3} />
          <Accent x={42} y={22} w={20} h={5} />
          <Box x={38} y={38} w={116} h={50} />
          {[46, 58, 70].map((y) => (
            <g key={y}>
              <circle className="shoji-thumb__line" cx={48} cy={y + 3} r={4} />
              <Line x={58} y={y + 1} w={70} h={3} />
            </g>
          ))}
        </>
      )
    case 'empty':
      return (
        <>
          <circle className="shoji-thumb__line" cx={80} cy={32} r={14} />
          <Line x={56} y={54} w={48} h={4} />
          <Line x={64} y={63} w={32} h={3} />
          <Accent x={64} y={74} w={32} />
        </>
      )
    case 'error':
      return (
        <>
          <Line x={48} y={20} w={20} h={18} />
          <Line x={70} y={20} w={20} h={18} />
          <Line x={92} y={20} w={20} h={18} />
          <Line x={54} y={48} w={52} h={4} />
          <Accent x={52} y={64} w={24} />
          <Box x={82} y={64} w={24} h={8} />
        </>
      )
    default:
      return null
  }
}

export function TemplateThumb({ id }: { id: PageId }) {
  return (
    <svg className="shoji-thumb" viewBox="0 0 160 96" aria-hidden="true" focusable="false">
      <Shapes id={id} />
    </svg>
  )
}
