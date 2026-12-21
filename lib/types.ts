export type Photo = {
  src: string
  alt: string
  width: number
  height: number
}

export type Amenity =
  | "ac"
  | "wifi"
  | "ensuite"
  | "inverter"
  | "veranda"
  | "breakfast"
  | "workspace"
  | "firepit"
  | "lounge"
  | "blackout"
  | "net"
  | "kettle"

export type DurationHours = 3 | 6 | 24

export type Room = {
  slug: string
  name: string
  summary: string
  description: string
  /** Sample naira amounts for each block. Replace after a local rate check. */
  rates: Record<DurationHours, number>
  /** Sample naira amount for one extra hour, if the room is free. */
  extensionPerHour: number
  capacity: number
  size: string
  bed: string
  bathroom: string
  amenities: Amenity[]
  featured: boolean
  restrictions: string
}

export type MenuCategoryId = "pepper-soup" | "sides" | "beer" | "flavoured" | "soft"

export type MenuItem = {
  id: string
  name: string
  description: string
  /** Sample naira amount used in an order. For a guide range, this is the top of the range. */
  price: number
  priceLow?: number
  priceHigh?: number
  category: MenuCategoryId
  portion: string
  spice?: "Mild" | "Medium" | "Hot"
  /** Beer and anything else that cannot be sold to a minor. */
  adultsOnly?: boolean
  featured?: boolean
}

export type MenuCategory = {
  id: MenuCategoryId
  label: string
  blurb: string
}

export type Experience = {
  slug: string
  title: string
  summary: string
  description: string
  when: string
  image: Photo
  enquiry: string
}

export type Testimonial = {
  id: string
  quote: string
  name: string
  context: string
  sample: true
}

export type TeamMember = {
  slug: string
  name: string
  role: string
  blurb: string
  image: Photo
  sample: true
}

export type GalleryShot = Photo & {
  tall?: boolean
}

export type CartLine = {
  id: string
  qty: number
}

export type Fulfillment = "dine-in" | "room" | "takeaway"

export function photo(src: string, alt: string, width: number, height: number): Photo {
  return { src, alt, width, height }
}
