import Image from "next/image"
import { cn } from "@/lib/cn"

export function Photo({
  src,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean | "eager"
}) {
  return (
    <div className={cn("relative overflow-hidden bg-sand", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={priority === true} fetchPriority={priority === true ? "high" : undefined} loading={priority ? "eager" : "lazy"} className="object-cover" />
    </div>
  )
}
