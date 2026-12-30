import type { CSSProperties, ReactNode } from "react"
import { beat, heroBeats } from "@/components/home/hero-beats"

function MaskedWord({ word, delay }: { word: string; delay: number }) {
  return (
    <span className="-my-[0.14em] inline-block overflow-hidden py-[0.14em] align-bottom">
      <span className="hx-lift inline-block origin-bottom-left">
        <span className="hx hx-rise inline-block origin-bottom-left" style={beat(delay)}>
          {word}
        </span>
      </span>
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

function Letters({ text, start, offset }: { text: string; start: number; offset: number }) {
  return (
    <span className="hx-lift inline-block whitespace-nowrap">
      {[...text].map((letter, index) => {
        const order = offset + index
        if (letter === " ") return " "
        return (
          <span key={index} className="hx-letter inline-block" style={{ "--d": `${start + order * 0.035}s`, "--s": `${2.4 + order * 0.06}s` } as CSSProperties}>
            {letter}
          </span>
        )
      })}
    </span>
  )
}

export function HeroHeadline() {
  const first = ["Enjoy", "a"]
  const tail = "cold one."
  return (
    <h1 id="hero-title" className="mt-3 font-display text-[2.6rem] font-medium leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.4rem]">
      <span className="sr-only">Rest well. Eat well. Enjoy a cold one.</span>
      <span aria-hidden="true">
        <Line words={["Rest", "well."]} start={heroBeats.rest} className="lg:block" />{" "}
        <Line words={["Eat", "well."]} start={heroBeats.eat} className="lg:block" />
        <span className="mt-1 block text-gold">
          {first.map((word, index) => (
            <span key={word}>
              <Letters text={word} start={heroBeats.enjoy} offset={first.slice(0, index).join("").length} />{" "}
            </span>
          ))}
          <span className="relative inline-block whitespace-nowrap">
            <Letters text={tail} start={heroBeats.enjoy} offset={first.join("").length} />
            <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.16em] left-0 h-[0.26em] w-full text-cream/80" aria-hidden="true" focusable="false">
              <path
                d="M4 16 C 60 6, 120 22, 180 12 S 270 8, 296 14"
                pathLength={1}
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                className="hx hx-draw"
                style={beat(heroBeats.underline)}
              />
            </svg>
          </span>
        </span>
      </span>
    </h1>
  )
}

export function HeroEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
      <span className="hx hx-line inline-block h-px w-8 origin-left bg-gold" aria-hidden="true" />
      <span className="hx hx-track">{children}</span>
    </p>
  )
}
