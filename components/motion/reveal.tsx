"use client"

import { m, type HTMLMotionProps, type Variants } from "motion/react"

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({ delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease, delay }}
      {...props}
    />
  )
}

const list: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 26 } },
}

export function RevealList(props: HTMLMotionProps<"ul">) {
  return <m.ul variants={list} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }} {...props} />
}

export function RevealItem(props: HTMLMotionProps<"li">) {
  return <m.li variants={item} {...props} />
}
