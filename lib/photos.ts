export type Photo = {
  src: string
  alt: string
}

const sample = "Sample photograph. Not a picture of what is served or rented here."

export const placePhotos = {
  yard: {
    src: "/images/photos/yard.webp",
    alt: `An evening yard with string lights. ${sample}`,
  },
  doors: {
    src: "/images/photos/doors.webp",
    alt: `Two separate doors. ${sample}`,
  },
  soup: {
    src: "/images/photos/catfish-pepper-soup.webp",
    alt: `A bowl of catfish pepper soup. ${sample}`,
  },
  bowl: {
    src: "/images/photos/goat-pepper-soup.webp",
    alt: `A bowl of goat pepper soup. ${sample}`,
  },
} as const

export const roomPhotos: Record<string, Photo> = {
  "rest-room": {
    src: "/images/photos/rest-room.webp",
    alt: `A made single bed. ${sample}`,
  },
  "private-double": {
    src: "/images/photos/private-double.webp",
    alt: `A made double bed. ${sample}`,
  },
  "corner-room": {
    src: "/images/photos/corner-room.webp",
    alt: `A double bed with a small desk. ${sample}`,
  },
}

const dishPhotos: Record<string, Photo> = {
  "goat-pepper-soup": { src: "/images/photos/goat-pepper-soup.webp", alt: `Goat pepper soup. ${sample}` },
  "catfish-pepper-soup": { src: "/images/photos/catfish-pepper-soup.webp", alt: `Catfish pepper soup. ${sample}` },
  "chicken-pepper-soup": { src: "/images/photos/chicken-pepper-soup.webp", alt: `Chicken pepper soup. ${sample}` },
  "assorted-pepper-soup": { src: "/images/photos/assorted-pepper-soup.webp", alt: `Assorted pepper soup. ${sample}` },
  "boiled-yam": { src: "/images/photos/boiled-yam.webp", alt: `Boiled yam. ${sample}` },
  "fried-plantain": { src: "/images/photos/fried-plantain.webp", alt: `Fried plantain. ${sample}` },
  zobo: { src: "/images/photos/zobo.webp", alt: `A glass of zobo. ${sample}` },
  water: { src: "/images/photos/water.webp", alt: `A bottle of water. ${sample}` },
  "sachet-water": { src: "/images/photos/sachet-water.webp", alt: `Bags of sachet water. ${sample}` },
}

const bottlePhotos: Record<string, string> = {
  "star-lager": "A bottle of Star Lager.",
  gulder: "A bottle of Gulder.",
  "33-export": "A bottle of 33 Export.",
  hero: "A bottle of Hero.",
  heineken: "A bottle of Heineken.",
  budweiser: "A bottle of Budweiser.",
  tiger: "A bottle of Tiger.",
  "guinness-fes": "A bottle of Guinness Foreign Extra Stout.",
  "smirnoff-ice": "A bottle of Smirnoff Ice.",
  desperados: "A bottle of Desperados.",
  "flying-fish": "A bottle of Flying Fish pressed lemon.",
  "star-radler": "A bottle of Star Radler.",
}

const colaIds = ["coke", "pepsi"]
const orangeIds = ["fanta", "chivita", "five-alive"]
const clearIds = ["sprite", "seven-up"]
const maltIds = ["maltina", "malta-guinness", "amstel-malta"]
const canIds = ["fearless", "predator", "power-horse"]

for (const [id, label] of Object.entries(bottlePhotos)) {
  dishPhotos[id] = { src: `/images/photos/${id}.webp`, alt: `${label} ${sample}` }
}
for (const id of colaIds) dishPhotos[id] = { src: "/images/photos/cola.webp", alt: `A glass of cola. ${sample}` }
for (const id of orangeIds) dishPhotos[id] = { src: "/images/photos/orange-drink.webp", alt: `An orange drink. ${sample}` }
for (const id of clearIds) dishPhotos[id] = { src: "/images/photos/cold-drink.webp", alt: `A clear cold drink. ${sample}` }
for (const id of maltIds) dishPhotos[id] = { src: "/images/photos/malt.webp", alt: `Bottled drinks. ${sample}` }
for (const id of canIds) dishPhotos[id] = { src: "/images/photos/can.webp", alt: `A plain can. ${sample}` }

export function menuPhoto(id: string): Photo | null {
  return dishPhotos[id] ?? null
}

export function roomPhoto(slug: string): Photo {
  return roomPhotos[slug] ?? roomPhotos["rest-room"]
}

export const photoCredits = [
  "Goat pepper soup and catfish pepper soup: Bukky658, Wikimedia Commons, CC BY-SA 4.0.",
  "Chicken pepper soup and boiled yam: NiferO, Wikimedia Commons, CC BY-SA 4.0. Both were cropped.",
  "Assorted pepper soup: bob walker, Wikimedia Commons, CC BY-SA 2.0.",
  "Fried plantain: Setor33, Wikimedia Commons, CC0.",
  "Zobo: Lyndadelz, Wikimedia Commons, CC BY-SA 4.0. Cropped.",
  "Sachet water: Rachad sanoussi, Wikimedia Commons, CC BY-SA 4.0.",
  "Yard, rooms, doors, and drink photographs: Pexels, used under the Pexels license. Photographers include Sóc Năng Động, furkanfdemir, Markus Winkler, Pixabay, Thomas Rainero, Ron Lach, Airam Dato-on, Tima Miroshnichenko, Vie Studio, and Леся Терехова.",
  "Star Lager: James Cridland, Flickr, CC BY 2.0. Cropped. https://www.flickr.com/photos/jamescridland/15362698815/",
  "Gulder: James Cridland, Flickr, CC BY 2.0. Cropped. https://www.flickr.com/photos/jamescridland/4442510315/",
  "33 Export: LeeKeoma, Wikimedia Commons, File:33.Export.JPG, CC0. Cropped.",
  "Hero: Josh Eson, Wikimedia Commons, File:Chess Play Lafia.jpg, CC BY-SA 4.0. Cropped.",
  "Heineken: Uttamstef12, Wikimedia Commons, File:Heineken Bottle.jpg, CC BY-SA 3.0. Cropped.",
  "Budweiser: Kimjon12, Wikimedia Commons, File:Budweiser Bottle.jpg, CC BY-SA 4.0. Cropped.",
  "Tiger: ADwarf, Wikimedia Commons, File:Tiger Beer Phuket Thailand 02.jpg, public domain. Cropped.",
  "Guinness Foreign Extra Stout: corestrength, Open Food Facts, CC BY-SA 3.0. Cropped. https://world.openfoodfacts.org/product/5000213012017/guinness-foreign-extra-stout",
  "Smirnoff Ice: Uttamstef12, Wikimedia Commons, File:Smirnoff Ice Original.jpg, CC BY-SA 3.0. Cropped.",
  "Desperados: Stefan Flöper, Wikimedia Commons, File:Desperados.jpg, CC BY-SA 4.0. Cropped.",
  "Flying Fish: Ossewa, Wikimedia Commons, File:Flying Fish pressed lemon.jpg, CC BY-SA 4.0. Cropped.",
  "Star Radler: kiliweb, Open Food Facts, CC BY-SA 3.0. Cropped. https://world.openfoodfacts.org/product/5025866001843/radler",
]
