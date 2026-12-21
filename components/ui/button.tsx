import Link from "next/link"
import type { ButtonHTMLAttributes, MouseEventHandler } from "react"
import { cn } from "@/lib/cn"

const variants = {
  primary: "bg-ink text-paper hover:bg-forest",
  gold: "bg-ink text-paper hover:bg-forest",
  cream: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
  paper: "bg-paper text-ink hover:bg-cream",
  ghost: "",
} as const

type Variant = keyof typeof variants

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> & {
  href?: string
  variant?: Variant
  tone?: "light" | "dark"
  external?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>
}

export function Button({
  href,
  variant = "primary",
  tone = "light",
  external = false,
  className,
  children,
  type = "button",
  onClick,
  ...props
}: Props) {
  const ghost =
    tone === "dark"
      ? "border border-cream/70 text-cream hover:bg-white/10"
      : "border border-ink text-ink hover:bg-ink hover:text-paper"
  const classes = cn(
        "btn-motion inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-center text-sm font-semibold uppercase tracking-[0.14em]",
    variant === "ghost" ? ghost : variants[variant],
    className,
  )

  if (href && external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {children}
      </a>
    )
  }

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
