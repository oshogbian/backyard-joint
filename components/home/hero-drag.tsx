"use client"

import { motion } from "framer-motion"
import { createContext, useContext, useRef, type ReactNode, type RefObject } from "react"

const AreaContext = createContext<RefObject<HTMLElement | null> | null>(null)

export function DragArea({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  return (
    <AreaContext.Provider value={ref}>
      <figure ref={ref} className={className}>
        {children}
      </figure>
    </AreaContext.Provider>
  )
}

export function Draggable({ className, children }: { className?: string; children: ReactNode }) {
  const area = useContext(AreaContext)
  return (
    <motion.div
      drag
      dragConstraints={area ?? undefined}
      dragElastic={0.15}
      dragMomentum={false}
      whileHover={{ scale: 1.03 }}
      whileDrag={{ scale: 1.08, zIndex: 30 }}
      className={`cursor-grab select-none active:cursor-grabbing ${className ?? ""}`}
    >
      {children}
    </motion.div>
  )
}
