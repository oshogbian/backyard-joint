"use client"

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react"
import type { ReactNode } from "react"
import { heroBeats } from "@/components/home/hero-beats"

const gold = "#d0ae54"
const glint = "#fff4d6"
const rise = { type: "spring", stiffness: 260, damping: 22 } as const
const drop = { type: "spring", stiffness: 420, damping: 16 } as const


function MaskedWord({ word, delay }: { word: string; delay: number }) {
  return (
    <span className="-my-[0.14em] inline-block overflow-hidden py-[0.14em] align-bottom">
      <motion.span
        className="inline-block origin-bottom-left"
        initial={{ y: "110%", rotate: 6 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ ...rise, delay }}
        whileHover={{ y: "-8%", rotate: -3 }}
      >
        {word}
      </motion.span>
    </span>
  )
}

function Line({ words, start, className }: { words: string[]; start: number; className?: string }) {
  return (
    <span className={className}>
      {words.map((word, index) => (
        <span key={word + index}>
          <MaskedWord word={word} delay={start + index * 0.09} />
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  )
}

function Letters({ text, start, offset, shimmer }: { text: string; start: number; offset: number; shimmer: boolean }) {
  return (
    <motion.span className="inline-block whitespace-nowrap" whileHover={{ y: -6, rotate: -2 }} transition={drop}>
      {[...text].map((letter, index) => {
        const order = offset + index
        if (letter === " ") return " "
        return (
          <motion.span
            key={index}
            className="inline-block"
            initial={{ y: "-0.9em", rotate: -24, opacity: 0, color: gold }}
            animate={{ y: 0, rotate: 0, opacity: 1, color: shimmer ? [gold, glint, gold] : gold }}
            transition={{
              y: { ...drop, delay: start + order * 0.035 },
              rotate: { ...drop, delay: start + order * 0.035 },
              opacity: { duration: 0.15, delay: start + order * 0.035 },
              color: { duration: 0.9, delay: 2.4 + order * 0.06, repeat: Infinity, repeatDelay: 4.2, ease: "easeInOut" },
            }}
          >
            {letter}
          </motion.span>
        )
      })}
    </motion.span>
  )
}

export function HeroHeadline() {
  const reduce = useReducedMotion()
  const first = "Enjoy a "
  const tail = "cold one."
  return (
    <h1 id="hero-title" className="mt-3 font-display text-[2.6rem] font-medium leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.4rem]">
      <span className="sr-only">Rest well. Eat well. Enjoy a cold one.</span>
      <span aria-hidden="true">
        <Line words={["Rest", "well."]} start={heroBeats.rest} className="lg:block" />{" "}
        <Line words={["Eat", "well."]} start={heroBeats.eat} className="lg:block" />
        <span className="mt-1 block text-gold">
          {first.split(" ").filter(Boolean).map((word, index, list) => (
            <span key={word}>
              <Letters text={word} start={heroBeats.enjoy} offset={list.slice(0, index).join("").length} shimmer={!reduce} />{" "}
            </span>
          ))}
          <span className="relative inline-block whitespace-nowrap">
            <Letters text={tail} start={heroBeats.enjoy} offset={first.replace(/ /g, "").length} shimmer={!reduce} />
            <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.16em] left-0 h-[0.26em] w-full text-cream/80" aria-hidden="true" focusable="false">
              <motion.path
                d="M4 16 C 60 6, 120 22, 180 12 S 270 8, 296 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ pathLength: { duration: 0.8, ease: [0.65, 0, 0.35, 1], delay: heroBeats.underline }, opacity: { duration: 0.1, delay: heroBeats.underline } }}
              />
            </svg>
          </span>
        </span>
      </span>
    </h1>
  )
}

export function HeroRise({ delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 200, damping: 24, delay: heroBeats.copy + delay }} {...props} />
}

export function HeroEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
      <motion.span className="inline-block h-px w-8 origin-left bg-gold" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} aria-hidden="true" />
      <motion.span initial={{ opacity: 0, letterSpacing: "0.5em" }} animate={{ opacity: 1, letterSpacing: "0.2em" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.span>
    </p>
  )
}
