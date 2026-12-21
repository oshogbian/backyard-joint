# Backyard Joint — design system

A calm, mobile-first site for short-stay rooms and a pepper-soup restaurant. The only mark is the house-and-bottle logo in `public/brand`. Charcoal text on warm paper, logo gold (`#D0AE54`) as the accent, and sample photographs that are labelled as samples. The room-time selector is the hero. Every booking and food order ends in WhatsApp until a hosted checkout exists. Beer is never bundled into a room price.

## File structure

```
app/                         routes, metadata, global CSS, icons
components/layout/           header, footer, mobile dock
components/ui/               button, container, logo, photo slot, icons
components/home/             landing sections
components/rooms/            cards and the booking form
components/menu/             category browser
components/cart/             tray state, header button, drawer
config/site.ts               name, WhatsApp, phone, address, hours, map, socials, draft rules
data/                        sample rooms and menu
lib/                         types, data access, money, phones, WhatsApp copy, SEO
public/brand/                app icons
public/images/photos/        sample photographs shown on the site
public/images/               retired prompt archive, not shown on the site
public/og.png                share image
```

A future CMS should return the same shapes exported from `lib/types.ts`. `lib/data.ts` is the only door components use to read rooms and menu items.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| ink | `#171717` | Text, the black in the logo |
| paper | `#F8F1E6` | Page background, close to the icon cream |
| gold | `#D0AE54` | The gold in the logo. Rules and the booking edge. Not small text |
| gold-ink | `#6E5924` | Small gold-coloured labels on paper |
| forest | `#1B3A2F` | Links |
| clay | `#8C3A1E` | Errors on paper |
| muted | `#5C564E` | Secondary text |

## Type

- Display: Fraunces, via `next/font`, optical serif. Headings only.
- Body: DM Sans. 17px base, 1.65 line height.
- Display scale: `clamp(2.9rem, 5vw + 0.6rem, 5.35rem)`, line-height 0.92.
- H2: `clamp(1.85rem, 2vw + 1rem, 3rem)`.
- H3: `clamp(1.35rem, 1vw + 1rem, 1.75rem)`.
- Eyebrow: 0.75rem, DM Sans, 0.16em tracking, uppercase.

## Spacing

4px base. Sections `py-16 sm:py-20 lg:py-28`. Content column `max-w-7xl`, gutter `px-4 sm:px-6`. Pictures are square-edged. Tap targets are at least 48px.

Sticky header is 4rem. Anchor targets use `scroll-margin` so they clear the header and the mobile dock.

## Components

- **Logo** — `public/brand/logo.svg` in the header from the `sm` breakpoint, the monogram below that, and the stacked lockup in the footer and on About. Do not redraw it.
- **Button** — ink fill, or a hairline ghost. Square, small caps. Gold is not a button fill.
- **Room card** — snap gallery, price in naira, capacity, amenity icons.
- **Booking form** — date, start time, and 3/6/24 hours update the sample total. Submit opens WhatsApp. Beer cannot be added here.
- **Menu browser** — sticky categories, portion, spice, 18+ on beer, quantity steppers.
- **Cart drawer** — slide-over, `localStorage` via `useSyncExternalStore` (no hydration mismatch).
- **Mobile header** — Book a room, Menu, WhatsApp, and Call, plus a tray button in the top row. The bottom bar repeats Book, Menu, and WhatsApp. Nothing floats over the booking form.
- **Rule** — a single gold hairline, the same gold as the bottle in the mark.

## Motion

The hero copy arrives once. The menu and the order tray slide. `prefers-reduced-motion: reduce` keeps every word and photograph visible. Sample photographs are labelled. They are not pictures of the premises.

## Voice

Calm and plain. Rooms are clean, private, and clearly priced for adults. No suggestive wording. Money is naira, such as `₦28,000`. Phones are Nigerian mobiles.

## Data

Sample rooms and the menu live in `data/`. Rates are labelled sample in the UI. House rules in `config/site.ts` are a draft. Business facts live only in `config/site.ts`.
