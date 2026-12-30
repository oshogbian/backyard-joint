import { Photo } from "@/components/ui/photo"
import { cn } from "@/lib/cn"
import { getMenuItem } from "@/lib/data"
import { menuPhoto } from "@/lib/photos"

type Vessel = "bottle" | "can" | "carton" | "sachet" | "glass"

const tints: Record<string, string> = {
  beer: "bg-[#f3e2b3] text-[#8a6a1f]",
  flavoured: "bg-[#f4d8c6] text-[#9a4a2a]",
  soft: "bg-[#d9e8dc] text-[#2f5d46]",
}

function vesselFor(text: string): Vessel {
  if (/\bcan\b/.test(text)) return "can"
  if (/carton/.test(text)) return "carton"
  if (/sachet/.test(text)) return "sachet"
  if (/glass/.test(text)) return "glass"
  return "bottle"
}

const shapes: Record<Vessel, string> = {
  bottle: "M26 6h12v10c0 4 8 8 8 18v32a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V34c0-10 8-14 8-18V6Z",
  can: "M20 14c0-4 24-4 24 0v4c2 1 2 3 2 5v40c0 3-1 5-3 6-6 2-16 2-22 0-2-1-3-3-3-6V23c0-2 0-4 2-5v-4Z",
  carton: "M20 22 26 10h12l6 12v46a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V22Z",
  sachet: "M16 18c6-4 26-4 32 0v44c-6 6-26 6-32 0V18Z",
  glass: "M18 14h28l-4 54a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4l-4-54Z",
}

export function DishPhoto({ id, className, sizes = "120px" }: { id: string; className?: string; sizes?: string }) {
  const photo = menuPhoto(id)
  if (!photo) {
    const item = getMenuItem(id)
    const vessel = vesselFor(`${item?.portion ?? ""} ${item?.description ?? ""}`.toLowerCase())
    return (
      <div className={cn("relative flex aspect-square items-center justify-center overflow-hidden", tints[item?.category ?? "soft"] ?? tints.soft, className)} aria-hidden="true">
        <svg viewBox="0 0 64 80" className="h-[72%] w-[72%] drop-shadow-sm">
          <path d={shapes[vessel]} fill="currentColor" opacity="0.85" />
          <rect x="18" y="40" width="28" height="14" rx="2" fill="#fffaf0" opacity="0.9" />
          <text x="32" y="50.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" fontFamily="var(--font-sans)">
            {(item?.name ?? "").replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase()}
          </text>
        </svg>
        <span className="absolute -right-3 -top-3 h-10 w-10 rounded-full bg-white/30" />
      </div>
    )
  }
  return <Photo src={photo.src} alt={photo.alt} sizes={sizes} className={cn("aspect-square", className)} />
}
