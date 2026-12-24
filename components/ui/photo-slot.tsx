import { Photo } from "@/components/ui/photo"
import { cn } from "@/lib/cn"
import { roomPhoto } from "@/lib/photos"

export function PhotoSlot({
  slug = "rest-room",
  className,
  note,
  priority = false,
}: {
  title?: string
  slug?: string
  className?: string
  note?: string
  priority?: boolean
}) {
  const photo = roomPhoto(slug)
  return (
    <div className={cn("relative", className)}>
      <Photo src={photo.src} alt={photo.alt} sizes="(min-width: 1024px) 40vw, 100vw" priority={priority} className="aspect-[4/3] rounded-[1.4rem]" />
      {note ? <p className="mt-2 text-sm text-muted">{note}</p> : null}
    </div>
  )
}
