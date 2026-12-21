/**
 * SAMPLE ROOMS AND RATES — replace after you compare nearby properties.
 * Amounts are naira, whole numbers, and are not tax-inclusive quotes.
 */
import type { Room } from "@/lib/types"

export const rooms: Room[] = [
  {
    slug: "rest-room",
    name: "Rest Room",
    summary: "A single room for one adult who needs a wash, a nap, or a few quiet hours.",
    description:
      "A made single bed, an ensuite shower, and enough room to change. Linen is replaced after every stay. The room has its own door, off the restaurant floor.",
    rates: { 3: 12_000, 6: 18_000, 24: 32_000 },
    extensionPerHour: 3_000,
    capacity: 1,
    size: "12 m²",
    bed: "Single bed, fresh linen each stay",
    bathroom: "Ensuite shower and toilet",
    amenities: ["ac", "wifi", "ensuite", "inverter", "kettle"],
    featured: true,
    restrictions: "One adult. No visitors.",
  },
  {
    slug: "private-double",
    name: "Private Double",
    summary: "A double room with an ensuite, for one or two adults.",
    description:
      "A double bed, blackout-ready curtains, and a private bathroom. It suits a break between journeys or a night near where you need to be. The price is for the room, not for food or beer.",
    rates: { 3: 18_000, 6: 28_000, 24: 48_000 },
    extensionPerHour: 4_000,
    capacity: 2,
    size: "18 m²",
    bed: "Double bed, fresh linen each stay",
    bathroom: "Ensuite shower and toilet",
    amenities: ["ac", "wifi", "ensuite", "inverter", "blackout", "kettle"],
    featured: true,
    restrictions: "Up to two adults. No extra visitors.",
  },
  {
    slug: "corner-room",
    name: "Corner Room",
    summary: "The quieter double, with a desk, for one or two adults.",
    description:
      "Set away from the restaurant door. A double bed, a small desk, and a reliable socket on the inverter. Use it to rest, work, or wait out a connection. Food is ordered separately.",
    rates: { 3: 22_000, 6: 34_000, 24: 56_000 },
    extensionPerHour: 4_500,
    capacity: 2,
    size: "20 m²",
    bed: "Double bed, fresh linen each stay",
    bathroom: "Ensuite shower and toilet",
    amenities: ["ac", "wifi", "ensuite", "inverter", "blackout", "workspace", "kettle"],
    featured: true,
    restrictions: "Up to two adults. No extra visitors.",
  },
]
