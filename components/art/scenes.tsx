import type { ReactNode } from "react"
import { cn } from "@/lib/cn"

function Scene({
  children,
  viewBox,
  className,
}: {
  children: ReactNode
  viewBox: string
  className?: string
}) {
  return (
    <svg viewBox={viewBox} className={cn("h-auto w-full", className)} aria-hidden="true" fill="none">
      {children}
    </svg>
  )
}

function Palm({ x, delay = "0s" }: { x: number; delay?: string }) {
  return (
    <g className="art-palm" style={{ transformOrigin: `${x}px 360px`, animationDelay: delay }}>
      <path d={`M${x} 360 C${x - 10} 270 ${x + 12} 190 ${x} 140`} stroke="#6e5924" strokeWidth="12" strokeLinecap="round" />
      <g className="art-frond" style={{ transformOrigin: `${x}px 140px`, animationDelay: delay }}>
        <path d={`M${x} 146 C${x - 30} 90 ${x - 90} 110 ${x - 130} 70 C${x - 80} 120 ${x - 30} 140 ${x} 146 Z`} fill="#1b3a2f" />
        <path d={`M${x} 142 C${x - 10} 70 ${x - 50} 30 ${x - 70} 8 C${x - 20} 40 ${x - 8} 90 ${x} 142 Z`} fill="#245445" />
        <path d={`M${x} 142 C${x + 16} 60 ${x + 60} 20 ${x + 90} 6 C${x + 40} 40 ${x + 12} 90 ${x} 142 Z`} fill="#1b3a2f" />
        <path d={`M${x} 146 C${x + 36} 90 ${x + 100} 100 ${x + 140} 58 C${x + 90} 120 ${x + 30} 140 ${x} 146 Z`} fill="#245445" />
        <path d={`M${x} 150 C${x + 20} 110 ${x + 70} 130 ${x + 100} 160 C${x + 50} 140 ${x + 16} 150 ${x} 150 Z`} fill="#1b3a2f" />
        <path d={`M${x} 150 C${x - 24} 110 ${x - 70} 130 ${x - 96} 168 C${x - 50} 140 ${x - 16} 152 ${x} 150 Z`} fill="#245445" />
      </g>
    </g>
  )
}

export function YardScene({ className }: { className?: string }) {
  const bulbs = [140, 250, 370, 490, 610, 730, 850, 970, 1070]
  return (
    <Scene viewBox="0 0 1200 520" className={className}>
      <rect width="1200" height="520" fill="#f3ece4" />
      <rect width="1200" height="280" fill="#f8f1e6" />
      <circle className="art-window" cx="1088" cy="72" r="36" fill="#d0ae54" />
      <path d="M0 300 C180 250 320 330 520 290 C760 240 900 320 1200 270 V520 H0 Z" fill="#1b3a2f" opacity="0.18" />
      <path d="M0 360 C220 320 400 390 640 350 C860 314 1000 380 1200 340 V520 H0 Z" fill="#e7dccb" />
      <Palm x={160} />
      <Palm x={980} delay="0.8s" />
      <path d="M40 90 Q360 150 600 78 T1160 110" stroke="#171717" strokeWidth="2" />
      {bulbs.map((x, index) => (
        <circle key={x} className="art-bulb" cx={x} cy={index % 2 === 0 ? 108 : 96} r="7" fill="#d0ae54" style={{ animationDelay: `${index * 0.25}s` }} />
      ))}
      <g>
        <path d="M418 228 Q600 86 782 228 L742 214 Q600 118 458 214 Z" fill="#1b3a2f" />
        <path d="M468 214 H732 Q748 214 748 232 V346 Q748 364 730 364 H470 Q452 364 452 346 V232 Q452 214 468 214 Z" fill="#f8f1e6" stroke="#171717" strokeWidth="3" />
        <path className="art-window" d="M498 286 V250 Q527 228 556 250 V286 Z" fill="#d0ae54" />
        <path d="M527 236 V286 M498 266 H556" stroke="#171717" strokeWidth="1.5" />
        <path className="art-window" d="M644 286 V250 Q673 228 702 250 V286 Z" fill="#d0ae54" style={{ animationDelay: "0.7s" }} />
        <path d="M673 236 V286 M644 266 H702" stroke="#171717" strokeWidth="1.5" />
        <path d="M568 364 V276 Q600 246 632 276 V364 Z" fill="#171717" />
        <circle cx="622" cy="318" r="4" fill="#d0ae54" />
      </g>
      <g>
        <path d="M248 414 H402" stroke="#6e5924" strokeWidth="10" strokeLinecap="round" />
        <path d="M268 420 V448 M382 420 V448" stroke="#6e5924" strokeWidth="6" strokeLinecap="round" />
        <path d="M294 368 H362 C362 400 348 408 328 408 C308 408 294 400 294 368 Z" fill="#8c3a1e" />
        <ellipse cx="328" cy="368" rx="34" ry="11" fill="#6b2a12" />
        <circle cx="316" cy="366" r="3" fill="#8c3a1e" />
        <circle cx="340" cy="370" r="2.5" fill="#8c3a1e" />
        <path className="art-smoke" d="M314 352 C306 332 322 324 314 304" stroke="#5c564e" strokeWidth="2" strokeLinecap="round" />
        <path className="art-smoke" d="M338 348 C348 326 332 316 342 294" stroke="#5c564e" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: "1.1s" }} />
      </g>
    </Scene>
  )
}

export function BowlScene({ className }: { className?: string }) {
  return (
    <Scene viewBox="0 0 280 220" className={className}>
      <ellipse cx="140" cy="188" rx="90" ry="14" fill="#e7dccb" />
      <path d="M48 120 C48 176 88 196 140 196 C192 196 232 176 232 120 Z" fill="#8c3a1e" />
      <path d="M64 120 C70 160 100 176 140 176 C180 176 210 160 216 120 Z" fill="#6b2a12" />
      <ellipse cx="140" cy="118" rx="86" ry="16" fill="#a33b22" />
      <ellipse cx="128" cy="112" rx="36" ry="6" fill="#c4622d" />
      <circle cx="108" cy="120" r="3.5" fill="#6b2a12" />
      <circle cx="146" cy="122" r="3" fill="#6b2a12" />
      <circle cx="172" cy="116" r="2.5" fill="#6b2a12" />
      <path d="M96 114 C88 98 104 90 92 76" stroke="#1b3a2f" strokeWidth="3" strokeLinecap="round" />
      <path className="art-smoke" d="M120 96 C112 72 128 64 118 40" stroke="#5c564e" strokeWidth="2.5" strokeLinecap="round" />
      <path className="art-smoke" d="M148 92 C156 66 140 56 152 32" stroke="#5c564e" strokeWidth="2.5" strokeLinecap="round" style={{ animationDelay: "0.9s" }} />
      <path className="art-smoke" d="M132 94 C126 68 142 58 130 34" stroke="#5c564e" strokeWidth="2" strokeLinecap="round" style={{ animationDelay: "1.6s" }} />
    </Scene>
  )
}

export function BedScene({ className }: { className?: string }) {
  return (
    <Scene viewBox="0 0 320 200" className={className}>
      <rect width="320" height="200" fill="#f3ece4" />
      <path d="M214 78 V36 Q255 12 296 36 V78 Z" fill="#f8f1e6" stroke="#171717" strokeWidth="2" />
      <path className="art-window" d="M222 72 V42 Q255 24 288 42 V72 Z" fill="#d0ae54" />
      <path className="art-curtain" d="M222 42 Q236 58 228 78" stroke="#8c3a1e" strokeWidth="3" strokeLinecap="round" />
      <path d="M38 168 V96 Q64 64 90 96 V168 Z" fill="#1b3a2f" />
      <path d="M58 118 H236 Q258 118 258 140 V156 Q258 168 236 168 H58 Q46 168 46 156 V140 Q46 118 58 118 Z" fill="#f8f1e6" stroke="#171717" strokeWidth="3" />
      <path d="M168 122 C180 148 214 150 252 136 V164 H168 Z" fill="#fae7ce" />
      <path d="M74 96 H112 Q124 96 124 108 V116 Q124 126 112 126 H74 Q64 126 64 116 V108 Q64 96 74 96 Z" fill="#fffaf3" stroke="#171717" strokeWidth="2" />
      <path d="M78 168 V184 M236 168 V184" stroke="#6e5924" strokeWidth="6" strokeLinecap="round" />
    </Scene>
  )
}

export function DoubleScene({ className }: { className?: string }) {
  return (
    <Scene viewBox="0 0 320 200" className={className}>
      <rect width="320" height="200" fill="#f3ece4" />
      <path d="M222 76 V34 Q262 10 302 34 V76 Z" fill="#f8f1e6" stroke="#171717" strokeWidth="2" />
      <path className="art-window" d="M230 70 V40 Q262 22 294 40 V70 Z" fill="#d0ae54" />
      <path className="art-curtain" d="M294 40 Q280 56 288 76" stroke="#8c3a1e" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 168 V100 Q50 66 78 100 V168 Z" fill="#1b3a2f" />
      <path d="M42 120 H262 Q282 120 282 142 V156 Q282 168 262 168 H42 Q28 168 28 156 V142 Q28 120 42 120 Z" fill="#f8f1e6" stroke="#171717" strokeWidth="3" />
      <path d="M176 124 C190 150 228 152 276 136 V164 H176 Z" fill="#fae7ce" />
      <path d="M54 98 H92 Q104 98 104 110 V118 Q104 128 92 128 H54 Q44 128 44 118 V110 Q44 98 54 98 Z" fill="#fffaf3" stroke="#171717" strokeWidth="2" />
      <path d="M110 98 H148 Q160 98 160 110 V118 Q160 128 148 128 H110 Q100 128 100 118 V110 Q100 98 110 98 Z" fill="#fffaf3" stroke="#171717" strokeWidth="2" />
      <path d="M52 168 V184 M258 168 V184" stroke="#6e5924" strokeWidth="6" strokeLinecap="round" />
    </Scene>
  )
}

export function DeskScene({ className }: { className?: string }) {
  return (
    <Scene viewBox="0 0 320 200" className={className}>
      <rect width="320" height="200" fill="#f3ece4" />
      <path d="M18 168 V104 Q42 74 66 104 V168 Z" fill="#1b3a2f" />
      <path d="M36 122 H176 Q194 122 194 140 V154 Q194 166 176 166 H36 Q24 166 24 154 V140 Q24 122 36 122 Z" fill="#f8f1e6" stroke="#171717" strokeWidth="3" />
      <path d="M128 126 C136 146 158 148 190 134 V162 H128 Z" fill="#fae7ce" />
      <path d="M48 104 H78 Q88 104 88 114 V120 Q88 128 78 128 H48 Q40 128 40 120 V114 Q40 104 48 104 Z" fill="#fffaf3" stroke="#171717" strokeWidth="2" />
      <path d="M46 166 V180 M172 166 V180" stroke="#6e5924" strokeWidth="5" strokeLinecap="round" />
      <path d="M204 118 H292" stroke="#6e5924" strokeWidth="10" strokeLinecap="round" />
      <path d="M218 124 V164 M278 124 V164" stroke="#6e5924" strokeWidth="5" strokeLinecap="round" />
      <path d="M248 118 V86" stroke="#171717" strokeWidth="3" strokeLinecap="round" />
      <path className="art-window" d="M226 86 Q248 62 270 86 Q260 100 248 100 Q236 100 226 86 Z" fill="#d0ae54" />
      <circle className="art-window" cx="248" cy="92" r="5" fill="#fae7ce" />
    </Scene>
  )
}

export function DoorsScene({ className }: { className?: string }) {
  return (
    <Scene viewBox="0 0 320 200" className={className}>
      <rect width="320" height="200" fill="#f3ece4" />
      <path d="M48 168 V78 Q98 28 148 78 V168 Z" fill="#f8f1e6" stroke="#171717" strokeWidth="3" />
      <path d="M78 112 H112 Q118 112 118 120 V124 Q118 130 112 130 H78 Q72 130 72 124 V120 Q72 112 78 112 Z" fill="#fae7ce" stroke="#171717" strokeWidth="2" />
      <circle cx="132" cy="124" r="4" fill="#d0ae54" />
      <path d="M176 168 V78 Q226 28 276 78 V168 Z" fill="#1b3a2f" />
      <ellipse className="art-bob" cx="226" cy="112" rx="22" ry="10" fill="#8c3a1e" />
      <circle cx="250" cy="124" r="4" fill="#d0ae54" />
    </Scene>
  )
}

function BowlBase({ broth = "#a33b22" }: { broth?: string }) {
  return (
    <>
      <rect width="280" height="220" fill="#f3ece4" />
      <ellipse cx="140" cy="188" rx="90" ry="14" fill="#e7dccb" />
      <path d="M48 120 C48 176 88 196 140 196 C192 196 232 176 232 120 Z" fill="#8c3a1e" />
      <path d="M64 120 C70 160 100 176 140 176 C180 176 210 160 216 120 Z" fill="#6b2a12" />
      <ellipse cx="140" cy="118" rx="86" ry="16" fill={broth} />
      <path className="art-smoke" d="M120 96 C112 72 128 64 118 40" stroke="#5c564e" strokeWidth="2.5" strokeLinecap="round" />
      <path className="art-smoke" d="M148 92 C156 66 140 56 152 32" stroke="#5c564e" strokeWidth="2.5" strokeLinecap="round" style={{ animationDelay: "0.9s" }} />
    </>
  )
}

function GoatDish() {
  return (
    <Scene viewBox="0 0 280 220">
      <BowlBase />
      <ellipse cx="118" cy="116" rx="16" ry="8" fill="#6b2a12" />
      <ellipse cx="156" cy="120" rx="14" ry="7" fill="#5a2410" />
      <path d="M96 114 C88 98 104 90 92 76" stroke="#1b3a2f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="172" cy="114" r="3" fill="#6b2a12" />
    </Scene>
  )
}

function CatfishDish() {
  return (
    <Scene viewBox="0 0 280 220">
      <BowlBase broth="#9a3a24" />
      <path d="M86 118 C104 98 154 98 184 116 C158 132 112 134 86 118 Z" fill="#e2c48a" stroke="#6e5924" strokeWidth="1.5" />
      <path d="M184 116 L208 102 L200 118 L208 130 Z" fill="#c4a15a" stroke="#6e5924" strokeWidth="1.5" />
      <circle cx="104" cy="114" r="2.6" fill="#171717" />
      <path d="M124 112 C140 106 158 110 172 116" stroke="#8c3a1e" strokeWidth="1.5" />
    </Scene>
  )
}

function ChickenDish() {
  return (
    <Scene viewBox="0 0 280 220">
      <BowlBase broth="#b4532a" />
      <path d="M104 124 C104 104 126 94 144 104 C154 92 176 100 170 118 C164 134 124 138 104 124 Z" fill="#e4c49a" stroke="#6e5924" strokeWidth="1.5" />
      <path d="M166 110 L188 100" stroke="#f8f1e6" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 116 C94 102 108 96 98 84" stroke="#1b3a2f" strokeWidth="3" strokeLinecap="round" />
    </Scene>
  )
}

function AssortedDish() {
  return (
    <Scene viewBox="0 0 280 220">
      <BowlBase />
      <ellipse cx="104" cy="116" rx="14" ry="8" fill="#5a2410" />
      <path d="M124 120 C132 110 150 110 160 120 C150 128 132 128 124 120 Z" fill="#e2c48a" />
      <ellipse cx="176" cy="114" rx="13" ry="8" fill="#c4a574" />
      <path d="M96 112 C90 98 104 92 96 80" stroke="#1b3a2f" strokeWidth="3" strokeLinecap="round" />
    </Scene>
  )
}

function PlateBase() {
  return (
    <>
      <rect width="280" height="220" fill="#f3ece4" />
      <ellipse cx="140" cy="168" rx="92" ry="16" fill="#e7dccb" />
      <ellipse cx="140" cy="150" rx="78" ry="28" fill="#fffcf8" stroke="#171717" strokeWidth="2" />
    </>
  )
}

function YamDish() {
  return (
    <Scene viewBox="0 0 280 220">
      <PlateBase />
      <ellipse cx="112" cy="142" rx="22" ry="12" fill="#f0e2c4" stroke="#6e5924" strokeWidth="1.5" />
      <ellipse cx="148" cy="136" rx="24" ry="13" fill="#f6ead0" stroke="#6e5924" strokeWidth="1.5" />
      <ellipse cx="168" cy="152" rx="20" ry="11" fill="#ead7b4" stroke="#6e5924" strokeWidth="1.5" />
    </Scene>
  )
}

function PlantainDish() {
  return (
    <Scene viewBox="0 0 280 220">
      <PlateBase />
      <path d="M96 150 C104 128 128 124 142 140 C132 156 108 160 96 150 Z" fill="#d0ae54" />
      <path d="M128 132 C140 112 168 114 176 134 C164 148 140 148 128 132 Z" fill="#c4922e" />
      <path d="M150 154 C162 140 186 142 190 158 C176 168 156 166 150 154 Z" fill="#b8832a" />
    </Scene>
  )
}

function BottleDish({ fill }: { fill: string }) {
  return (
    <Scene viewBox="0 0 280 220">
      <rect width="280" height="220" fill="#f3ece4" />
      <ellipse cx="140" cy="188" rx="46" ry="10" fill="#e7dccb" />
      <path d="M124 78 H156 V96 C176 104 180 124 180 150 V176 Q180 188 168 188 H112 Q100 188 100 176 V150 C100 124 104 104 124 96 Z" fill={fill} stroke="#171717" strokeWidth="2" />
      <rect x="126" y="58" width="28" height="22" rx="3" fill="#d0ae54" stroke="#171717" strokeWidth="2" />
      <rect x="118" y="128" width="44" height="28" rx="4" fill="#f8f1e6" opacity="0.85" />
    </Scene>
  )
}

function GlassDish({ fill }: { fill: string }) {
  return (
    <Scene viewBox="0 0 280 220">
      <rect width="280" height="220" fill="#f3ece4" />
      <ellipse cx="140" cy="188" rx="50" ry="10" fill="#e7dccb" />
      <path d="M104 70 H176 L166 176 Q164 188 140 188 Q116 188 114 176 Z" fill="#fffcf8" stroke="#171717" strokeWidth="2" />
      <path d="M112 108 H168 L162 170 Q160 180 140 180 Q120 180 118 170 Z" fill={fill} />
    </Scene>
  )
}

const dishes = {
  "goat-pepper-soup": GoatDish,
  "catfish-pepper-soup": CatfishDish,
  "chicken-pepper-soup": ChickenDish,
  "assorted-pepper-soup": AssortedDish,
  "boiled-yam": YamDish,
  "fried-plantain": PlantainDish,
  "star-lager": () => <BottleDish fill="#c4a15a" />,
  gulder: () => <BottleDish fill="#b0893a" />,
  "33-export": () => <BottleDish fill="#c4a15a" />,
  "life-continental": () => <BottleDish fill="#d0ae54" />,
  goldberg: () => <BottleDish fill="#c4922e" />,
  hero: () => <BottleDish fill="#b0893a" />,
  "trophy-lager": () => <BottleDish fill="#c4a15a" />,
  heineken: () => <BottleDish fill="#2f6b4f" />,
  budweiser: () => <BottleDish fill="#8c3a1e" />,
  tiger: () => <BottleDish fill="#c4a15a" />,
  "guinness-fes": () => <BottleDish fill="#3a2418" />,
  "legend-stout": () => <BottleDish fill="#3a2418" />,
  "smirnoff-ice": () => <BottleDish fill="#d7e4ea" />,
  desperados: () => <BottleDish fill="#c4a15a" />,
  "flying-fish": () => <BottleDish fill="#d0ae54" />,
  "star-radler": () => <BottleDish fill="#e2c48a" />,
  orijin: () => <BottleDish fill="#6b3a1e" />,
  coke: () => <BottleDish fill="#6b2a12" />,
  fanta: () => <BottleDish fill="#c4622d" />,
  sprite: () => <BottleDish fill="#d7e4ea" />,
  pepsi: () => <BottleDish fill="#1b3a2f" />,
  "seven-up": () => <BottleDish fill="#2f6b4f" />,
  maltina: () => <BottleDish fill="#6b3a1e" />,
  "malta-guinness": () => <BottleDish fill="#3a2418" />,
  "amstel-malta": () => <BottleDish fill="#6b3a1e" />,
  water: () => <BottleDish fill="#d7e4ea" />,
  "sachet-water": () => <GlassDish fill="#d7e4ea" />,
  chivita: () => <BottleDish fill="#c4622d" />,
  "five-alive": () => <BottleDish fill="#d0ae54" />,
  fearless: () => <BottleDish fill="#8c3a1e" />,
  predator: () => <BottleDish fill="#1b3a2f" />,
  "power-horse": () => <BottleDish fill="#6e5924" />,
  zobo: () => <GlassDish fill="#8c2f3a" />,
} as const

export function DishSketch({ id, className }: { id: string; className?: string }) {
  const Sketch = dishes[id as keyof typeof dishes] ?? GoatDish
  return (
    <div className={className}>
      <Sketch />
    </div>
  )
}

const sketches = {
  "rest-room": BedScene,
  "private-double": DoubleScene,
  "corner-room": DeskScene,
} as const

export function RoomSketch({ slug, className }: { slug: string; className?: string }) {
  const Sketch = sketches[slug as keyof typeof sketches] ?? BedScene
  return <Sketch className={className} />
}
