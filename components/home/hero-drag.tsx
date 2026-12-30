"use client"

import { motion, useScroll, useTransform, type MotionValue } from "motion/react"
import { createContext, useContext, useRef, type ReactNode, type RefObject } from "react"

type Area = { ref: RefObject<HTMLElement | null>; progress: MotionValue<number> }

const AreaContext = createContext<Area | null>(null)

export function DragArea({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  return (
    <AreaContext.Provider value={{ ref, progress: scrollYProgress }}>
      <figure ref={ref} className={className}>
        {children}
      </figure>
    </AreaContext.Provider>
  )
}

export function Parallax({ distance, className, children }: { distance: number; className?: string; children: ReactNode }) {
  const area = useContext(AreaContext)
  const page = useScroll().scrollYProgress
  const y = useTransform(area?.progress ?? page, [0, 1], [0, distance])
  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

export function Draggable({ className, delay = 0, children }: { className?: string; delay?: number; children: ReactNode }) {
  const area = useContext(AreaContext)
  return (
    <motion.div
      drag
      dragConstraints={area?.ref}
      dragElastic={0.15}
      dragMomentum={false}
      initial={{ scale: 0.7, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 14, delay }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 1.08 }}
      whileDrag={{ scale: 1.08, rotate: 3, zIndex: 30 }}
      className={`cursor-grab select-none active:cursor-grabbing ${className ?? ""}`}
    >
      {children}
    </motion.div>
  )
}
