# Backyard Joint – Bar & Lodge

A working website for short-stay rooms and a pepper-soup restaurant. Guests check a room for 3, 6, or 24 hours, or order food, and both finish in a pre-filled WhatsApp message. Nothing is paid on the site. Beer is never included in a room price.

The name and the mark live in `public/brand`. Use those files. Do not redraw the logo. The live mark is the circular seal: `logo.png` on light backgrounds and `logo-on-dark.png` on the dark footer.

Room names, sample rates, the menu, and the draft house rules are not live operating facts. Contact details in `config/site.ts` are placeholders, marked in that file. Do not publish a guessed address.

## Setup

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
npm run verify
```

`npm run verify` checks naira formatting, Nigerian phone numbers, a 6-hour quote with an optional bowl of pepper soup, and the WhatsApp message text.

## Change the WhatsApp number, phone, address, and hours

Edit `config/site.ts`. That file is the only place these facts live:

| Field | What to put |
| --- | --- |
| `contact.whatsapp` | Digits only, country code, no plus. Example: `2348031234567`. The current value `234XXXXXXXXXX` is a placeholder. |
| `contact.phoneDisplay` | The number guests read, such as `+234 803 123 4567`. |
| `contact.phoneTel` | The same number for the phone link, such as `+2348031234567`. |
| `contact.email` | A real inbox. |
| `contact.address` | The real street, neighbourhood, city, and state. Do not publish a guessed address. |
| `contact.mapEmbedUrl` | The `src` from Google Maps → Share → Embed a map. Until this is a `https://www.google.com/maps/...` URL, the contact page shows “Map coming soon” instead of the wrong pin. |
| `contact.socials` | Real profile URLs. |
| `hours` | 24-hour local times. `00:00` means midnight. |
| `url` | The live domain, no trailing slash. This feeds the sitemap, canonical URLs, and the share card. |
| `rules` | Draft house rules. A lawyer and the actual state and local offices have to confirm them before you treat them as final. |

The name, tagline, and hero headline are in the same file.

## Edit rooms, menu, and prices

- Rooms: `data/rooms.ts`. Each room has sample naira rates for 3, 6, and 24 hours, plus an hourly extension. `capacity` is what the booking form will not exceed.
- Menu: `data/menu.ts`. Pepper soup, sides, beer, and soft drinks. Beer is `adultsOnly` and cannot be added on the room form. `featured: true` puts a dish on the home page.

Components read these files only through `lib/data.ts`. A later CMS or database should return the same shapes from `lib/types.ts` and replace the functions in `lib/data.ts`.

## Photographs

The live pages show sample photographs in `public/images/photos`. They are real photographs, and they are not pictures of this lodge, these rooms, the food, or the bottles served here. Captions say so. When the premises exist, replace them with photographs of the real rooms, bathrooms, bowls, bottles, and the street entrance. Credits are on the About page.

`public/images/` also holds a retired backyard-lodge archive, and `npm run placeholders` rebuilds that archive. Running the script does not change `public/og.png` or the sample photographs.

The logo component is `components/ui/logo.tsx`. It only points at the seal files in `public/brand`. Favicons are `app/icon.png` and `app/apple-icon.png`. The share image is `public/og.png`.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, import the repository. Framework preset: Next.js. No extra environment variables are required.
3. Set `url` in `config/site.ts` to the production domain, or set `NEXT_PUBLIC_SITE_URL` to that domain, and redeploy.
4. Replace the WhatsApp number, phone, address, map, and sample copy before you share the link. Until those are real, WhatsApp and Call do not open a placeholder number, and search engines are asked not to index the site.
5. Set `socialsLive` to `true` only after the Instagram, Facebook, and TikTok profiles are confirmed.

`npm run build` is what Vercel runs. The site is static: rooms are generated at build time from `data/rooms.ts`.
