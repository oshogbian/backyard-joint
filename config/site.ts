/**
 * Single source for public business facts.
 *
 * The name and the mark are Backyard Joint – Bar & Lodge. The circular seal
 * files in public/brand are the only mark. Do not redraw them.
 *
 * PLACEHOLDERS — edit before launch. Anything in [brackets], the WhatsApp
 * digits `234XXXXXXXXXX`, example.com links, and the map sentinel are not real.
 * Do not invent a street address here; paste the real one.
 *
 * Room and menu figures in the data files are sample rates. Do not treat them
 * as a market price or a tax-inclusive total.
 */

export type DayHours = {
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday"
  opens: string
  closes: string
}

export const site = {
  name: "Backyard Joint",
  subtitle: "Bar & Lodge",
  fullName: "Backyard Joint – Bar & Lodge",
  tagline: "Hotel comfort. Backyard vibes.",
  heroHeadline: "We bring the hotel to your backyard.",
  description:
    "Backyard Joint is a bar and lodge for clean, private short stays and a bowl of pepper soup. Book 3, 6, or 24 hours, see the sample price, and confirm on WhatsApp before you pay.",
  /** PLACEHOLDER — the live domain, no trailing slash. */
  url: "https://backyardjoint.example",
  locale: "en_NG",
  currency: "NGN",
  legalYear: 2026,

  nav: [
    { href: "/rooms", label: "Rooms" },
    { href: "/menu", label: "Menu" },
    { href: "/location", label: "Location" },
    { href: "/about", label: "About" },
    { href: "/policies", label: "Policies" },
  ],

  /**
   * Draft operating rules. Confirm the wording with a Nigerian lawyer and the
   * state and local offices that license the actual premises before you take payment.
   */
  rules: {
    durations: [3, 6, 24] as const,
    checkInBuffer: "Arrive within 15 minutes of the start time so the room can be ready.",
    lateArrival: "The room is held for 30 minutes after the start time. After that it can be released. Message us if you are on the way.",
    extension: "An extension is charged per hour at the room’s extension rate, and only if the next block is free.",
    cancellation:
      "Cancel at least 2 hours before the start time for a refund of anything already paid. Inside 2 hours, the booked block is kept. A no-show is charged the booked block.",
    visitors: "Only the adults named on the booking enter the room. Extra visitors are not added at the door.",
    age: "Guests are 18 or older. Staff check a government photo ID in person at arrival. This website does not ask for your NIN or a copy of your ID.",
    alcohol:
      "Beer, stout, and flavoured drinks are sold separately, to adults, and only where a local liquor licence allows it. They are never included in a room price.",
    complaints: "Tell the duty manager during your stay, or email the address on this site. Say what happened and what you want done.",
    emergency: "In an emergency call local emergency services first, then the duty phone on this site.",
    privacy:
      "We keep the name and phone number you send so we can confirm the booking, reach you about the stay, and handle a complaint or refund. We do not use that message for marketing unless you ask. We do not store card numbers. Payment, when it is switched on, stays with the payment provider.",
  },

  pricingNote:
    "Sample rates for planning. They are not a quote. Any tax or local levy is added only after an accountant confirms it, and the full amount is shown again before you pay.",

  contact: {
    /** PLACEHOLDER. Digits only, international format, no plus. */
    whatsapp: "234XXXXXXXXXX",
    phoneDisplay: "+234 XXX XXX XXXX",
    phoneTel: "+234XXXXXXXXXX",
    email: "hello@backyardjoint.example",
    address: {
      street: "[Street address — replace this placeholder]",
      area: "[Neighbourhood — replace this placeholder]",
      city: "[City — replace this placeholder]",
      state: "[State — replace this placeholder]",
      country: "Nigeria",
    },
    mapEmbedUrl: "PASTE_GOOGLE_MAPS_EMBED_SRC",
    landmarks: "[Nearest landmark — replace this placeholder]",
    access: "The room entrance and the restaurant entrance are separate. Directions name which door to use.",
    parking: "[Parking or drop-off — replace this placeholder]",
    /** Set true only after these profiles are confirmed. Unconfirmed links stay off the site. */
    socialsLive: false,
    socials: [
      { id: "instagram", label: "Instagram", href: "https://instagram.com/backyardjoint" },
      { id: "facebook", label: "Facebook", href: "https://facebook.com/backyardjoint" },
      { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@backyardjoint" },
    ],
  },

  /** PLACEHOLDER hours — restaurant and the hours a stay may start. */
  hours: [
    { day: "Monday", opens: "08:00", closes: "22:00" },
    { day: "Tuesday", opens: "08:00", closes: "22:00" },
    { day: "Wednesday", opens: "08:00", closes: "22:00" },
    { day: "Thursday", opens: "08:00", closes: "22:00" },
    { day: "Friday", opens: "08:00", closes: "23:00" },
    { day: "Saturday", opens: "08:00", closes: "23:00" },
    { day: "Sunday", opens: "08:00", closes: "22:00" },
  ] as DayHours[],
} as const

export type SiteNavHref = (typeof site.nav)[number]["href"]
