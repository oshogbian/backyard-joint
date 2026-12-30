import Link from "next/link"
import { PhotoSlot } from "@/components/ui/photo-slot"
import { Button } from "@/components/ui/button"
import { rateFor } from "@/lib/data"
import { formatNaira } from "@/lib/format"
import type { Room } from "@/lib/types"

export function RoomCard({ room, priority = false }: { room: Room; priority?: boolean }) {
  return (
    <article className="panel flex h-full flex-col rounded-[1.6rem] p-3 sm:p-4">
      <Link href={`/rooms/${room.slug}`} tabIndex={-1} aria-hidden="true" className="block">
        <PhotoSlot title={room.name} slug={room.slug} priority={priority} shared />
      </Link>
      <h2 className="mt-4 font-display text-2xl leading-tight">
        <Link href={`/rooms/${room.slug}`} className="hover:text-forest">
          {room.name}
        </Link>
      </h2>
      <p className="mt-3 font-display text-3xl leading-none">{formatNaira(rateFor(room, 3))}</p>
      <p className="mt-1 text-sm text-muted">sample price for 3 hours</p>
      <div className="mt-4">
        <Button href={`/rooms/${room.slug}#book`} className="w-full sm:w-auto">
          Book this room
        </Button>
      </div>
      <p className="mt-4 text-muted">{room.summary}</p>
      <p className="mt-2 text-sm">
        6 hours {formatNaira(rateFor(room, 6))} · 24 hours {formatNaira(rateFor(room, 24))}
      </p>
      <p className="mt-2 text-sm text-muted">{room.restrictions}</p>
    </article>
  )
}
