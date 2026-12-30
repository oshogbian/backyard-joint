"use client"

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "motion/react"
import { createContext, useCallback, useContext, useEffect, useRef, useState, type PointerEvent, type ReactNode, type RefObject } from "react"

type Piece = "beer" | "soup"
type Burst = { x: number; y: number; key: number }
type Area = {
  ref: RefObject<HTMLElement | null>
  progress: MotionValue<number>
  px: MotionValue<number>
  py: MotionValue<number>
  register: (piece: Piece, node: HTMLDivElement | null) => void
  checkTouch: () => void
}

const AreaContext = createContext<Area | null>(null)
const soft = { stiffness: 120, damping: 18, mass: 0.6 }

export function DragArea({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const pieces = useRef<Partial<Record<Piece, HTMLDivElement | null>>>({})
  const touching = useRef(false)
  const [burst, setBurst] = useState<Burst | null>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const px = useSpring(rawX, soft)
  const py = useSpring(rawY, soft)
  const rotateY = useTransform(px, [-0.5, 0.5], [-5, 5])
  const rotateX = useTransform(py, [-0.5, 0.5], [4, -4])

  function track(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || reduce || !ref.current) return
    const box = ref.current.getBoundingClientRect()
    rawX.set((event.clientX - box.left) / box.width - 0.5)
    rawY.set((event.clientY - box.top) / box.height - 0.5)
  }

  function settle() {
    rawX.set(0)
    rawY.set(0)
  }

  const register = useCallback((piece: Piece, node: HTMLDivElement | null) => {
    pieces.current[piece] = node
  }, [])

  const checkTouch = useCallback(() => {
    const { beer, soup } = pieces.current
    if (!beer || !soup || !ref.current) return
    const a = beer.getBoundingClientRect()
    const b = soup.getBoundingClientRect()
    const ax = a.left + a.width / 2
    const ay = a.top + a.height / 2
    const bx = b.left + b.width / 2
    const by = b.top + b.height / 2
    const near = Math.hypot(ax - bx, ay - by) < ((a.width + b.width) / 2) * 0.7
    if (near && !touching.current) {
      const box = ref.current.getBoundingClientRect()
      setBurst({ x: (ax + bx) / 2 - box.left, y: Math.min(a.top, b.top) - box.top + 12, key: Date.now() })
      navigator.vibrate?.(25)
    }
    touching.current = near
  }, [])

  return (
    <AreaContext.Provider value={{ ref, progress: scrollYProgress, px, py, register, checkTouch }}>
      <motion.figure
        ref={ref}
        className={className}
        onPointerMove={track}
        onPointerLeave={settle}
        style={{ rotateX, rotateY, transformPerspective: 1400 }}
      >
        {children}
        <AnimatePresence>
          {burst ? <Cheers key={burst.key} x={burst.x} y={burst.y} onDone={() => setBurst(null)} /> : null}
        </AnimatePresence>
      </motion.figure>
    </AreaContext.Provider>
  )
}

function Cheers({ x, y, onDone }: { x: number; y: number; onDone: () => void }) {
  useEffect(() => {
    const id = window.setTimeout(onDone, 2000)
    return () => window.clearTimeout(id)
  }, [onDone])

  return (
    <motion.div
      className="pointer-events-none absolute z-40"
      style={{ left: x, top: y }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      aria-hidden="true"
    >
      {Array.from({ length: 10 }, (_, index) => (
        <motion.span
          key={index}
          className="absolute left-0 top-0 h-3 w-1 origin-bottom rounded-full bg-gold"
          style={{ rotate: index * 36, x: "-50%", y: "-100%" }}
          initial={{ scaleY: 0, opacity: 1, translateY: 0 }}
          animate={{ scaleY: [0, 1.4, 0.6], opacity: [1, 1, 0], translateY: [-4, -26, -38] }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      ))}
      <motion.p
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-[170%] whitespace-nowrap rounded-full bg-paper px-3.5 py-1.5 text-sm font-semibold text-ink shadow-lg"
        initial={{ scale: 0.4, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 520, damping: 18 }}
      >
        Cheers! <span className="font-normal text-muted">Soup and a cold one.</span>
      </motion.p>
    </motion.div>
  )
}

export function Parallax({ distance, depth = 0, className, children }: { distance: number; depth?: number; className?: string; children: ReactNode }) {
  const area = useContext(AreaContext)
  const page = useScroll().scrollYProgress
  const still = useMotionValue(0)
  const x = useTransform(area?.px ?? still, (value) => value * depth)
  const y = useTransform([area?.progress ?? page, area?.py ?? still], ([scroll, pointer]: number[]) => scroll * distance + pointer * depth)
  return (
    <motion.div style={{ x, y }} className={className}>
      {children}
    </motion.div>
  )
}

export function CueTag({ delay, className, children }: { delay: number; className?: string; children: ReactNode }) {
  return (
    <motion.p
      className={className}
      initial={{ y: 0, rotate: 0 }}
      animate={{ y: [0, -16, 0, -5, 0], rotate: [0, -6, 4, -2, 0] }}
      transition={{ duration: 0.9, delay, ease: "easeOut" }}
    >
      {children}
    </motion.p>
  )
}

export function Draggable({ piece, className, children }: { piece: Piece; className?: string; children: ReactNode }) {
  const area = useContext(AreaContext)
  return (
    <motion.div
      ref={(node) => area?.register(piece, node)}
      drag
      dragConstraints={area?.ref}
      dragElastic={0.15}
      dragMomentum={false}
      onDrag={area?.checkTouch}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 1.08 }}
      whileDrag={{ scale: 1.08, rotate: 3, zIndex: 30 }}
      className={`cursor-grab select-none active:cursor-grabbing ${className ?? ""}`}
    >
      {children}
    </motion.div>
  )
}

export function SwayLights({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 90, damping: 12 })
  const skewX = useTransform(velocity, [-2500, 0, 2500], [-6, 0, 6], { clamp: true })
  const scaleY = useTransform(velocity, [-2500, 0, 2500], [1.35, 1, 1.35], { clamp: true })
  return <motion.div style={{ skewX, scaleY, originY: 0 }}>{children}</motion.div>
}

export function Magnetic({ className, children }: { className?: string; children: ReactNode }) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 260, damping: 18 })
  const y = useSpring(rawY, { stiffness: 260, damping: 18 })
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      style={{ x, y }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || reduce) return
        const box = event.currentTarget.getBoundingClientRect()
        rawX.set((event.clientX - box.left - box.width / 2) * 0.25)
        rawY.set((event.clientY - box.top - box.height / 2) * 0.35)
      }}
      onPointerLeave={() => {
        rawX.set(0)
        rawY.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
