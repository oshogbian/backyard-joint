import { SharedPhoto } from "@/components/motion/page-transition"
import { Photo } from "@/components/ui/photo"
import { cn } from "@/lib/cn"
import { roomPhoto } from "@/lib/photos"

export function PhotoSlot({
  slug = "rest-room",
  className,
  note,
  priority = false,
  shared = false,
}: {
  title?: string
  slug?: string
  className?: string
  note?: string
  priority?: boolean
  shared?: boolean
}) {
  const photo = roomPhoto(slug)
  const image = <Photo src={photo.src} alt={photo.alt} sizes="(min-width: 1024px) 40vw, 100vw" priority={priority} className="aspect-[4/3] rounded-[1.4rem]" />
  return (
    <div className={cn("relative", className)}>
      {shared ? <SharedPhoto name={`room-photo-${slug}`}>{image}</SharedPhoto> : image}
      {note ? <p className="mt-2 text-sm text-muted">{note}</p> : null}
    </div>
  )
}
