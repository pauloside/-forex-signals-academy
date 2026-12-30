type Candle = { o: number; h: number; l: number; c: number }
type Level = { label: string; value: number; tone: "entry" | "stop" | "target" }

function makeCandles(count: number, start: number, seed: number): Candle[] {
  let s = seed
  const rand = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  const candles: Candle[] = []
  let price = start
  for (let i = 0; i < count; i++) {
    const o = price
    const c = o + (rand() - 0.38) * 9
    const h = Math.max(o, c) + rand() * 4
    const l = Math.min(o, c) - rand() * 4
    candles.push({ o, h, l, c })
    price = c
  }
  return candles
}

const toneColor: Record<Level["tone"], string> = {
  entry: "var(--gold-pale)",
  stop: "#d98b7a",
  target: "var(--gold)",
}

export function CandlestickChart({
  levels,
  start = 2380,
  count = 30,
  seed = 7,
}: {
  levels: Level[]
  start?: number
  count?: number
  seed?: number
}) {
  const candles = makeCandles(count, start, seed)
  const W = 600
  const H = 300
  const padR = 92
  const padY = 16
  const values = [...candles.flatMap((c) => [c.h, c.l]), ...levels.map((l) => l.value)]
  const max = Math.max(...values) + 4
  const min = Math.min(...values) - 4
  const y = (v: number) => padY + ((max - v) / (max - min)) * (H - padY * 2)
  const step = (W - padR) / count
  const bodyW = step * 0.55

  const avg = candles.map((_, i) => {
    const slice = candles.slice(Math.max(0, i - 4), i + 1)
    return slice.reduce((sum, c) => sum + c.c, 0) / slice.length
  })
  const linePath = avg.map((v, i) => `${i === 0 ? "M" : "L"}${(i * step + step / 2).toFixed(1)} ${y(v).toFixed(1)}`).join(" ")

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Illustrative XAU/USD candlestick chart with sample entry, stop loss and take profit levels">
      {[0.2, 0.4, 0.6, 0.8].map((f) => (
        <line key={f} x1="0" x2={W - padR} y1={H * f} y2={H * f} stroke="rgb(247 242 234 / 0.06)" />
      ))}

      {levels.map((l) => (
        <g key={l.label}>
          <line x1="0" x2={W - padR + 6} y1={y(l.value)} y2={y(l.value)} stroke={toneColor[l.tone]} strokeOpacity="0.7" strokeDasharray="4 5" />
          <rect x={W - padR + 8} y={y(l.value) - 10} width={padR - 10} height="20" rx="4" fill={toneColor[l.tone]} fillOpacity="0.14" />
          <text x={W - padR + 14} y={y(l.value) + 4} fill={toneColor[l.tone]} fontSize="11" fontWeight="600" fontFamily="var(--font-manrope)">
            {l.label}
          </text>
        </g>
      ))}

      <g data-candles>
        {candles.map((c, i) => {
          const up = c.c >= c.o
          const x = i * step + step / 2
          const color = up ? "var(--gold)" : "rgb(247 242 234 / 0.35)"
          return (
            <g key={i}>
              <line x1={x} x2={x} y1={y(c.h)} y2={y(c.l)} stroke={color} strokeWidth="1.2" />
              <rect
                x={x - bodyW / 2}
                y={y(Math.max(c.o, c.c))}
                width={bodyW}
                height={Math.max(1.5, Math.abs(y(c.o) - y(c.c)))}
                rx="1"
                fill={up ? "var(--gold)" : "var(--navy)"}
                stroke={color}
              />
            </g>
          )
        })}
      </g>

      <path data-chart-line d={linePath} fill="none" stroke="var(--gold-bright)" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  )
}
