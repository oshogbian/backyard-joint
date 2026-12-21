import { mkdir } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const root = path.resolve("public")
const C = {
  ink: "#171717",
  gold: "#D0AE54",
  cream: "#FAE7CE",
  paper: "#FFF8EF",
  deep: "#0E2A22",
  forest: "#14382C",
  palm: "#1E4D3A",
  leaf: "#2F6B4F",
  terra: "#C4622D",
  clay: "#8C3A1E",
  sand: "#E7C99A",
  linen: "#F3E2C8",
}

const style =
  "Photorealistic, shot in southern Nigeria (a lived-in backyard lodge, not a generic resort). Deep green foliage, warm amber light, terracotta, cream linen, cane, laterite or smooth concrete, Ankara textiles. Natural skin tones if people appear: West African, candid, not posed at the camera. No readable text, no logo, no watermark, no brand names on bottles."

function hash(value) {
  let h = 2166136261
  for (const char of value) h = Math.imul(h ^ char.charCodeAt(0), 16777619)
  return h >>> 0
}

function pattern() {
  return `<pattern id="adire" width="64" height="64" patternUnits="userSpaceOnUse">
    <circle cx="32" cy="32" r="14" fill="none" stroke="${C.gold}" stroke-width="1.4" opacity="0.55"/>
    <circle cx="32" cy="32" r="3.5" fill="${C.gold}" opacity="0.7"/>
    <circle cx="6" cy="6" r="2" fill="${C.gold}" opacity="0.45"/>
    <path d="M16 32h10M38 32h10M32 16v10M32 38v10" stroke="${C.cream}" stroke-width="1.2" opacity="0.4"/>
  </pattern>`
}

function palm(x, y, scale, flip = 1) {
  return `<g transform="translate(${x} ${y}) scale(${flip * scale} ${scale})">
    <path d="M0 10 C 10 -30 8 -80 0 -120" stroke="#0B241C" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M0 -110 C -55 -145 -100 -100 -78 -58" fill="${C.leaf}"/>
    <path d="M0 -112 C 48 -150 100 -112 74 -55" fill="${C.palm}"/>
    <path d="M-4 -118 C -16 -168 -8 -198 18 -188 C 8 -160 6 -140 -4 -118" fill="#245C40"/>
    <path d="M6 -108 C 30 -150 78 -160 48 -112" fill="#1A4032"/>
  </g>`
}

function bulbs(w, y0 = 54) {
  let marks = `<path d="M10 ${y0 - 16} Q ${w / 2} ${y0 + 46} ${w - 10} ${y0 - 10}" fill="none" stroke="${C.gold}" stroke-width="2.5"/>`
  const count = Math.max(6, Math.round(w / 140))
  for (let i = 0; i < count; i += 1) {
    const x = 36 + i * ((w - 72) / (count - 1))
    const y = y0 + Math.sin(i * 1.3) * 16
    marks += `<path d="M${x} ${y0 - 8} V${y - 6}" stroke="${C.gold}" stroke-width="1.4"/>`
    marks += `<circle cx="${x}" cy="${y}" r="6" fill="${C.gold}"/>`
    marks += `<circle cx="${x}" cy="${y}" r="2.2" fill="${C.cream}"/>`
  }
  return marks
}

function lodge(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 70 L70 8 L140 70 V150 H0 Z" fill="${C.forest}"/>
    <rect x="58" y="40" width="24" height="20" fill="${C.gold}"/>
    <path d="M16 40h8M82 40h8" stroke="${C.gold}" stroke-width="3"/>
    <rect x="58" y="44" width="10" height="6" fill="${C.deep}"/>
    <rect x="72" y="44" width="10" height="6" fill="${C.deep}"/>
    <path d="M60 150 V112 h22 v38" fill="${C.gold}"/>
    <circle cx="76" cy="132" r="2" fill="${C.deep}"/>
  </g>`
}

function wrap(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>${pattern()}
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#102820"/>
        <stop offset="55%" stop-color="#1E4D3A"/>
        <stop offset="100%" stop-color="#C4622D"/>
      </linearGradient>
      <radialGradient id="fire" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F2C14E"/>
        <stop offset="45%" stop-color="#C4622D"/>
        <stop offset="100%" stop-color="#C4622D" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${body}
  </svg>`
}

function yard(w, h, seed) {
  const n = hash(seed)
  const lodgeX = w * (0.22 + (n % 18) / 100)
  const fireX = w * (0.48 + ((n >> 5) % 20) / 100)
  return wrap(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="url(#sky)"/>
     <ellipse cx="${w * 0.7}" cy="${h * 0.62}" rx="${w * 0.55}" ry="${h * 0.18}" fill="#E7A15A" opacity="0.35"/>
     <rect y="${h * 0.62}" width="${w}" height="${h}" fill="${C.deep}"/>
     <ellipse cx="${w * 0.5}" cy="${h * 0.64}" rx="${w * 0.7}" ry="${h * 0.08}" fill="#1A4032"/>
     <ellipse cx="${fireX}" cy="${h * 0.78}" rx="${w * 0.22}" ry="${h * 0.1}" fill="url(#fire)"/>
     <ellipse cx="${fireX}" cy="${h * 0.8}" rx="${w * 0.06}" ry="${h * 0.02}" fill="#F2C14E"/>
     ${palm(w * 0.02, h * 0.92, h / 420)}
     ${palm(w * 0.96, h * 0.9, h / 380, -1)}
     ${palm(w * 0.18, h * 0.78, h / 700)}
     ${bulbs(w, h * 0.1)}
     ${lodge(lodgeX, h * 0.4, h / 460)}
     <rect x="${w * 0.16}" y="${h * 0.74}" width="${w * 0.16}" height="${h * 0.035}" rx="10" fill="${C.sand}" opacity="0.9"/>
     <rect x="${w * 0.58}" y="${h * 0.76}" width="${w * 0.1}" height="${h * 0.03}" rx="8" fill="${C.terra}" opacity="0.85"/>`,
  )
}

function room(w, h, seed) {
  const n = hash(seed)
  const wall = n % 2 === 0 ? C.linen : "#E7D3B8"
  const bed = n % 3 === 0 ? C.cream : "#FFFDF8"
  return wrap(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="${wall}"/>
     <rect y="${h * 0.72}" width="${w}" height="${h}" fill="#C4A27A"/>
     <rect y="${h * 0.7}" width="${w}" height="${h * 0.04}" fill="#E7D3B8"/>
     <rect x="${w * 0.12}" y="${h * 0.18}" width="${w * 0.28}" height="${h * 0.32}" fill="${C.deep}"/>
     <rect x="${w * 0.16}" y="${h * 0.23}" width="${w * 0.2}" height="${h * 0.22}" fill="${C.gold}" opacity="0.85"/>
     <path d="M${w * 0.26} ${h * 0.23} V${h * 0.45} M${w * 0.16} ${h * 0.34} H${w * 0.36}" stroke="${C.deep}" stroke-width="3"/>
     <rect x="${w * 0.38}" y="${h * 0.48}" width="${w * 0.5}" height="${h * 0.28}" rx="18" fill="${bed}"/>
     <rect x="${w * 0.42}" y="${h * 0.4}" width="${w * 0.16}" height="${h * 0.12}" rx="10" fill="${C.sand}"/>
     <rect x="${w * 0.6}" y="${h * 0.4}" width="${w * 0.18}" height="${h * 0.12}" rx="10" fill="${n % 2 ? C.terra : C.palm}"/>
     <rect x="${w * 0.08}" y="${h * 0.62}" width="18" height="${h * 0.18}" fill="${C.forest}"/>
     ${bulbs(w, 36)}`,
  )
}

function plate(w, h, mound, side) {
  return wrap(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="#2A1C14"/>
     <ellipse cx="${w / 2}" cy="${h * 0.7}" rx="${w * 0.4}" ry="${h * 0.08}" fill="#000" opacity="0.25"/>
     <ellipse cx="${w / 2}" cy="${h * 0.58}" rx="${w * 0.34}" ry="${h * 0.22}" fill="${C.linen}"/>
     <ellipse cx="${w * 0.46}" cy="${h * 0.52}" rx="${w * 0.16}" ry="${h * 0.12}" fill="${mound}"/>
     <ellipse cx="${w * 0.66}" cy="${h * 0.56}" rx="${w * 0.08}" ry="${h * 0.06}" fill="${side}"/>
     <ellipse cx="${w * 0.34}" cy="${h * 0.6}" rx="${w * 0.05}" ry="${h * 0.035}" fill="${C.leaf}"/>`,
  )
}

function bowl(w, h, stew) {
  return wrap(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="#1C3328"/>
     <ellipse cx="${w / 2}" cy="${h * 0.62}" rx="${w * 0.32}" ry="${h * 0.1}" fill="${C.ink}" opacity="0.25"/>
     <path d="M${w * 0.22} ${h * 0.48} Q ${w / 2} ${h * 0.9} ${w * 0.78} ${h * 0.48}" fill="${C.sand}"/>
     <ellipse cx="${w / 2}" cy="${h * 0.48}" rx="${w * 0.28}" ry="${h * 0.12}" fill="${stew}"/>
     <circle cx="${w * 0.42}" cy="${h * 0.46}" r="${w * 0.03}" fill="${C.leaf}"/>
     <circle cx="${w * 0.58}" cy="${h * 0.5}" r="${w * 0.02}" fill="${C.cream}"/>`,
  )
}

function grill(w, h) {
  let skewers = ""
  for (let i = 0; i < 4; i += 1) {
    const x = w * (0.28 + i * 0.14)
    skewers += `<line x1="${x}" y1="${h * 0.28}" x2="${x + 30}" y2="${h * 0.7}" stroke="${C.sand}" stroke-width="4"/>`
    for (let k = 0; k < 4; k += 1) {
      skewers += `<rect x="${x + k * 6}" y="${h * (0.34 + k * 0.08)}" width="22" height="14" rx="4" fill="${k % 2 ? C.terra : C.clay}" transform="rotate(-18 ${x} ${h * 0.5})"/>`
    }
  }
  return wrap(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="#1A120E"/>
     <rect x="${w * 0.18}" y="${h * 0.62}" width="${w * 0.64}" height="${h * 0.08}" fill="#3A2418"/>
     ${Array.from({ length: 7 }, (_, i) => `<rect x="${w * (0.22 + i * 0.08)}" y="${h * 0.4}" width="6" height="${h * 0.28}" fill="${C.ink}"/>`).join("")}
     ${skewers}
     <ellipse cx="${w / 2}" cy="${h * 0.72}" rx="${w * 0.2}" ry="18" fill="url(#fire)"/>`,
  )
}

function glass(w, h, liquid) {
  return wrap(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="${C.palm}"/>
     <path d="M${w * 0.36} ${h * 0.18} H${w * 0.64} L${w * 0.58} ${h * 0.72} H${w * 0.42} Z" fill="${C.cream}" opacity="0.9"/>
     <path d="M${w * 0.39} ${h * 0.36} H${w * 0.61} L${w * 0.57} ${h * 0.7} H${w * 0.43} Z" fill="${liquid}"/>
     <rect x="${w * 0.46}" y="${h * 0.72}" width="${w * 0.08}" height="${h * 0.08}" fill="${C.cream}"/>
     <circle cx="${w * 0.48}" cy="${h * 0.42}" r="6" fill="${C.cream}" opacity="0.7"/>`,
  )
}

function dessert(w, h) {
  return wrap(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="${C.linen}"/>
     <ellipse cx="${w / 2}" cy="${h * 0.62}" rx="${w * 0.3}" ry="${h * 0.08}" fill="${C.sand}"/>
     <circle cx="${w * 0.42}" cy="${h * 0.48}" r="${w * 0.1}" fill="${C.cream}"/>
     <circle cx="${w * 0.56}" cy="${h * 0.5}" r="${w * 0.09}" fill="${C.terra}"/>
     <path d="M${w * 0.3} ${h * 0.4} Q ${w / 2} ${h * 0.55} ${w * 0.7} ${h * 0.38}" fill="none" stroke="${C.gold}" stroke-width="4"/>`,
  )
}

function portrait(w, h, letter, tint) {
  return wrap(
    w,
    h,
    `<rect width="${w}" height="${h}" fill="${tint}"/>
     <rect width="${w}" height="${h}" fill="url(#adire)" opacity="0.15"/>
     <circle cx="${w / 2}" cy="${h * 0.42}" r="${w * 0.28}" fill="${C.cream}"/>
     <text x="${w / 2}" y="${h * 0.48}" text-anchor="middle" font-family="Georgia, serif" font-size="${w * 0.22}" fill="${C.ink}">${letter}</text>
     <text x="${w / 2}" y="${h * 0.78}" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="${C.gold}">SAMPLE</text>`,
  )
}

const images = []

function add(file, w, h, alt, kind, prompt, extra = {}) {
  images.push({ file, w, h, alt, kind, prompt: `${prompt} ${style}`, extra })
}

const roomSlugs = [
  ["palm-shade-suite", "Palm Shade Suite", "a private veranda under real palms"],
  ["firepit-cabin", "Firepit Cabin", "a cabin a few steps from an evening firepit"],
  ["veranda-double", "Veranda Double", "a simple double opening onto a wooden veranda"],
  ["string-light-studio", "String-Light Studio", "a studio looking into a canopy of warm bulbs"],
  ["garden-room", "Garden Room", "a ground-floor room beside a planted garden"],
  ["gold-window-loft", "Gold Window Loft", "an upstairs loft with a gold-framed four-pane window"],
  ["family-lodge", "Family Lodge", "a larger family room with a wide veranda"],
  ["bunk-corner", "Bunk Corner", "a friends’ room with four wooden bunks and a private bath"],
]

for (const [slug, name, scene] of roomSlugs) {
  add(`images/rooms/${slug}-1.webp`, 1200, 800, `${name} bed`, "room", `The bed in ${name} at a Nigerian backyard lodge: ${scene}. Linen, a proper mattress, warm wood, no hotel-corridor carpet.`)
  add(`images/rooms/${slug}-2.webp`, 1200, 800, `${name} outlook`, "yard", `Outside ${name}: ${scene}. Evening in the yard, palms, string lights, cane chairs.`)
  add(`images/rooms/${slug}-3.webp`, 1200, 800, `${name} detail`, "room", `A quiet detail of ${name}: bathroom tile or a side table, gold hardware, cream linen, Nigerian craft not marble-hotel gloss.`)
}

const foods = [
  ["beef-suya", "grill", "Beef suya on thin sticks over charcoal, heavy yaji, sliced onion and tomato on the side, night market light."],
  ["chicken-suya", "grill", "Chicken suya with charred edges and yaji, on a metal grill in a backyard."],
  ["ram-suya", "grill", "Fatty ram suya, smoky, pepper-red, served on paper over a wooden table."],
  ["asun", "plate", "Peppered asun: crisp goat bites in a hot red sauce with fried plantain."],
  ["grilled-croaker", "plate", "A whole grilled croaker, scored and peppered, on a platter with slices of onion."],
  ["peppered-gizzard", "bowl", "Peppered gizzard in a small hot pan, glossy and spicy."],
  ["ofada-ayamase", "plate", "Ofada rice with dark ayamase green-pepper stew and assorted meat, served on a flat plate."],
  ["nkwobi", "bowl", "Nkwobi in a wooden bowl, palm-oil sauce, utazi leaves on top."],
  ["goat-pepper-soup", "bowl", "Goat pepper soup in a bowl, light broth, scent leaves, steam."],
  ["abacha", "plate", "Abacha African salad with ugba, garden egg, and palm oil, colourful and fresh."],
  ["isi-ewu", "bowl", "Isi ewu, spiced goat head in a wide bowl, palm oil sauce, for a sharing table."],
  ["efo-riro", "bowl", "Efo riro, deep green spinach stew with stockfish and meat."],
  ["jollof-chicken", "plate", "Smoky party jollof, reddish-orange, with grilled chicken and a little coleslaw. The rice has a party-pot bottom."],
  ["fried-rice-plantain", "plate", "Nigerian vegetable fried rice with caramelised fried plantain."],
  ["poundo-egusi", "bowl", "Smooth pounded yam beside a bowl of egusi soup with assorted meat."],
  ["amala-gbegiri", "bowl", "Dark amala with yellow gbegiri, green ewedu, and a red stew, the Abeokuta classic."],
  ["coconut-rice", "plate", "Coastal coconut rice, pale and fragrant, with fried fish."],
  ["white-rice-ofada", "plate", "White rice, a rich ofada stew, and fried plantain."],
  ["puff-puff", "dessert", "A pile of warm golden puff puff, slightly irregular, just fried."],
  ["meat-pie", "dessert", "Nigerian meat pies with a flaky golden crust, one broken open to show the mince."],
  ["spring-rolls", "plate", "Crisp spring rolls with a small bowl of pepper dip."],
  ["peppered-snails", "bowl", "Large peppered snails in a hot sauce, a sharing plate."],
  ["dodo", "plate", "Ripe dodo, fried plantain with caramelised edges."],
  ["akara-pap", "bowl", "Akara bean cakes beside a bowl of warm pap."],
  ["chapman", "glass", "A tall Chapman: fruit bits, ice, a deep orange-red drink, bitters, condensation on the glass."],
  ["zobo", "glass", "Cold zobo, deep hibiscus red, ginger and pineapple, in a tumbler."],
  ["palm-wine", "glass", "Fresh palm wine, cloudy and pale, in a calabash cup on a wooden table."],
  ["backyard-gold", "glass", "A short gold-toned citrus cocktail with a honey edge, ice, a backyard at dusk behind it."],
  ["cold-lager", "glass", "A very cold unlabelled lager bottle, heavy condensation, no brand name visible."],
  ["malt", "glass", "A chilled dark malt drink in a plain bottle, no logo."],
  ["puff-puff-sundae", "dessert", "Warm puff puff with vanilla ice cream and a thread of honey."],
  ["coconut-cake", "dessert", "A slice of damp coconut cake, not too sweet, on a ceramic plate."],
  ["plantain-foster", "dessert", "Caramel plantain with a scoop of ice cream."],
  ["chin-chin-ice", "dessert", "Crunchy chin chin over vanilla ice cream."],
]

const foodKind = {
  grill: () => "grill",
  plate: () => "plate",
  bowl: () => "bowl",
  glass: () => "glass",
  dessert: () => "dessert",
}

for (const [id, kind, sentence] of foods) {
  add(`images/menu/${id}.webp`, 800, 800, sentence, foodKind[kind](), `${sentence} Close food photography on a backyard table at night.`)
}

add("images/hero/evening-yard.webp", 1600, 900, "Evening at Backyard Joint: string lights, palms, and the lodge", "yard", "Wide cinematic dusk photograph of a Nigerian backyard lodge. String lights overhead, palm crowns, a low building with one gold-lit window and an arched door, cane lounge chairs, a small firepit, laterite path. No sign writing.")
add("images/concept/room-and-yard.webp", 1400, 933, "A made lodge room opening onto a lit backyard", "room", "A doorway view: crisp linen bed in the foreground, and beyond it the lit backyard with palms and bulbs. The point is that the hotel room and the joint are ten steps apart.")
add("images/about/the-yard.webp", 1400, 933, "The backyard at dusk, palms and a low lodge building", "yard", "Dusk over the whole yard. Palms, a low lodge, people small in the distance if at all, smoke from a grill, warm and green.")

const experiences = [
  ["outdoor-lounge", "Outdoor lounge with cane chairs, Ankara cushions in green and gold, string lights, no crowd blocking the furniture."],
  ["live-music", "A three-piece band under palms at night, small and close, instruments real, audience seated on low chairs."],
  ["game-night", "Friends around a wooden table playing cards, bottles and small chops, laughter, backyard night."],
  ["sunday-chill", "A slow Sunday afternoon, softer light, pepper soup on a table, empty chairs in palm shade."],
  ["birthdays", "A small birthday table outdoors, cake, warm bulbs, ten people not a ballroom."],
  ["small-gatherings", "A modest gathering around a low fire, everyone seated, the lodge behind them."],
]
for (const [slug, sentence] of experiences) {
  add(`images/experiences/${slug}.webp`, 1200, 800, sentence, "yard", sentence)
}

const gallery = [
  ["lights.webp", 800, 1000, "Close view of warm string lights over cane lounge chairs."],
  ["fire.webp", 800, 800, "A low firepit at night, sparks, faces only as silhouettes if any."],
  ["plates.webp", 800, 1000, "Suya and small plates crowded on a wooden backyard table."],
  ["veranda.webp", 800, 800, "A lodge veranda with a gold-lit window and an arched door."],
  ["palms.webp", 800, 1000, "Palm shade over a laterite path in late afternoon."],
  ["table.webp", 800, 800, "A shared table set for a small gathering, Ankara napkins."],
  ["room.webp", 800, 1000, "A made bed with cream linen, morning light, mosquito net tied back."],
  ["night.webp", 800, 800, "The yard after dark, bulbs against deep green leaves."],
  ["morning.webp", 1200, 800, "Morning light on the lodge wall and the garden."],
]
for (const [file, w, h, sentence] of gallery) {
  add(`images/gallery/${file}`, w, h, sentence, file.includes("room") ? "room" : "yard", sentence)
}

const team = [
  ["adaeze", "A", "Adaeze, host, a Nigerian woman in her thirties, cream polo, standing by the gate at dusk, friendly, not a studio headshot."],
  ["tunde", "T", "Tunde, the grill lead, a Nigerian man by the coals, apron optional, evening, confident and at work."],
  ["chioma", "C", "Chioma, who keeps the rooms, a Nigerian woman in the lodge doorway, linen and keys, warm daylight."],
  ["ibrahim", "I", "Ibrahim, who holds the late door and the music, a Nigerian man under string lights, relaxed."],
]
for (const [slug, letter, sentence] of team) {
  add(`images/team/${slug}.webp`, 800, 1000, `Portrait of ${sentence}`, "portrait", sentence, { letter })
}

function draw(item) {
  if (item.kind === "room") return room(item.w, item.h, item.file)
  if (item.kind === "grill") return grill(item.w, item.h)
  if (item.kind === "plate") return plate(item.w, item.h, C.terra, C.gold)
  if (item.kind === "bowl") return bowl(item.w, item.h, item.file.includes("efo") || item.file.includes("ewedu") ? C.leaf : C.terra)
  if (item.kind === "glass") return glass(item.w, item.h, item.file.includes("zobo") ? "#8C1D40" : item.file.includes("palm") ? "#F3E2C8" : C.gold)
  if (item.kind === "dessert") return dessert(item.w, item.h)
  if (item.kind === "portrait") return portrait(item.w, item.h, item.extra.letter, C.forest)
  return yard(item.w, item.h, item.file)
}

await mkdir(path.join(root, "images"), { recursive: true })
for (const item of images) {
  const dest = path.join(root, item.file)
  await mkdir(path.dirname(dest), { recursive: true })
  const svg = draw(item)
  await sharp(Buffer.from(svg)).webp({ quality: 68 }).toFile(dest)
}

console.log(`wrote ${images.length} retired placeholder images; left og.png and IMAGE-PROMPTS.md alone`)
