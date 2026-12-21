import { menu, menuCategories } from "@/data/menu"
import { rooms } from "@/data/rooms"
import type { DurationHours, MenuCategoryId, MenuItem, Room } from "@/lib/types"

export function listRooms(): readonly Room[] {
  return rooms
}

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((room) => room.slug === slug)
}

export function listFeaturedRooms(): Room[] {
  return rooms.filter((room) => room.featured)
}

export function rateFor(room: Room, hours: DurationHours): number {
  return room.rates[hours]
}

export function listMenuCategories() {
  return menuCategories
}

export function listMenuItems(): readonly MenuItem[] {
  return menu
}

export function getMenuItem(id: string): MenuItem | undefined {
  return menu.find((item) => item.id === id)
}

export function listMenuByCategory(): { category: (typeof menuCategories)[number]; items: MenuItem[] }[] {
  return menuCategories.map((category) => ({
    category,
    items: menu.filter((item) => item.category === category.id),
  }))
}

export function listSoups(): MenuItem[] {
  return menu.filter((item) => item.category === "pepper-soup")
}

export function listFeaturedDishes(): MenuItem[] {
  return menu.filter((item) => item.featured)
}

export function categoryLabel(id: MenuCategoryId): string {
  return menuCategories.find((category) => category.id === id)?.label ?? id
}
