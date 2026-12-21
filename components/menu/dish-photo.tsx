import { Photo } from "@/components/ui/photo"
import { cn } from "@/lib/cn"
import { menuPhoto } from "@/lib/photos"

export function DishPhoto({ id, className, sizes = "120px" }: { id: string; className?: string; sizes?: string }) {
  const photo = menuPhoto(id)
  if (!photo) {
    return (
      <div className={cn("flex aspect-square items-center justify-center bg-sand px-1 text-center text-[10px] font-semibold leading-tight text-muted", className)}>
        Photo soon
      </div>
    )
  }
  return <Photo src={photo.src} alt={photo.alt} sizes={sizes} className={cn("aspect-square", className)} />
}
