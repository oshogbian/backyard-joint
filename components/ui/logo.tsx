"use client"

import Image from "next/image"
import { useState } from "react"
import { cn } from "@/lib/cn"

type Kind = "horizontal" | "monogram" | "stacked" | "responsive"

type Props = {
  variant?: "onLight" | "onDark"
  kind?: Kind
  className?: string
  priority?: boolean
}

export function Logo({ variant = "onLight", kind = "horizontal", className, priority = false }: Props) {
  const px = kind === "stacked" ? 320 : 160
  const src = variant === "onDark" ? `/brand/logo-on-dark-${px}.webp` : `/brand/logo-${px}.webp`
  const [play, setPlay] = useState(false)
  const size =
    kind === "responsive"
      ? "h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem]"
      : kind === "stacked"
        ? "h-28 w-28"
        : kind === "monogram"
          ? "h-12 w-12"
          : "h-16 w-16"

  return (
    <span className={cn("logo-mark", play && "logo-mark-play", size, className)}>
      <Image
        src={src}
        alt=""
        width={px}
        height={px}
        preload={priority}
        loading={priority ? "eager" : "lazy"}
        unoptimized
        className="logo-mark-image"
        onLoad={() => setPlay(true)}
      />
    </span>
  )
}
