import { cn } from "@/lib/cn"

const SPAN = 240
const SAG = 26
const WIDTH = 1440
const bulbs = Array.from({ length: WIDTH / 40 }, (_, index) => {
  const x = 20 + index * 40
  const t = (x % SPAN) / SPAN
  const y = 6 + 4 * SAG * t * (1 - t)
  return { x, y: Math.round(y * 10) / 10, delay: (index * 0.37) % 2.6 }
})
const wire = Array.from({ length: WIDTH / SPAN }, (_, index) => {
  const start = index * SPAN
  return `M${start} 6 Q${start + SPAN / 2} ${6 + SAG * 2} ${start + SPAN} 6`
}).join(" ")

export function StringLights({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} 56`} preserveAspectRatio="xMidYMin slice" className={cn("block h-12 w-full", className)} aria-hidden="true" focusable="false">
      <path d={wire} fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
      {bulbs.map((bulb) => (
        <g key={bulb.x} transform={`translate(${bulb.x} ${bulb.y})`}>
          <line y1="0" y2="6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cy="12" r="9" fill="#d0ae54" opacity="0.18" className="bulb-glow" style={{ animationDelay: `${bulb.delay}s` }} />
          <circle cy="12" r="4.5" fill="#f3d98c" className="bulb" style={{ animationDelay: `${bulb.delay}s` }} />
        </g>
      ))}
    </svg>
  )
}
