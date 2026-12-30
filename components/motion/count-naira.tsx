"use client"

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"
import { useEffect } from "react"
import { formatNaira } from "@/lib/format"

export function CountNaira({ value }: { value: number }) {
  const reduce = useReducedMotion()
  const target = useMotionValue(value)
  const spring = useSpring(target, { stiffness: 170, damping: 26 })
  const text = useTransform(spring, (current) => formatNaira(Math.round(current)))

  useEffect(() => {
    if (reduce) spring.jump(value)
    target.set(value)
  }, [reduce, spring, target, value])

  return <motion.span>{text}</motion.span>
}
