# Nice-Mason Serene and Suites — Website

A modern, awards-style hotel website for **Nice-Mason Serene and Suites**, Benin City, Nigeria.
Built with **Next.js (App Router) + TypeScript**, **Tailwind CSS**, **Framer Motion**, **react-day-picker** and the **Poppins** font.

## Getting started

```bash
npm install
npm run dev        # development server → http://localhost:3000
npm run build      # production build
npm start          # run the production build
```

> Deploy on any Node host (VPS, Render, Railway, etc.). Note: the admin page writes to
> `data/rooms.json` on disk, so it needs a host with a persistent filesystem — it will
> not persist on serverless platforms like Vercel (see "Editing pricing" below).

---

## ✏️ Things the owner will want to change

### 1. Booking email

The booking email is set to **info@nice-mason.com** in
[`lib/constants.ts`](lib/constants.ts):

```ts
export const BOOKING_EMAIL = "info@nice-mason.com";
```

Change it there if it ever needs updating — every "Book via Email" button
and the footer update automatically.

### 2. Contact numbers (calls & WhatsApp)

All contact details live in **one file**: [`lib/constants.ts`](lib/constants.ts)

| Constant          | Purpose                                   | Current value        |
| ----------------- | ----------------------------------------- | -------------------- |
| `PHONE_DISPLAY`   | Phone number shown on the site            | `0705 164 4020`      |
| `PHONE_TEL`       | Number dialled by click-to-call links     | `+2347051644020`     |
| `WHATSAPP_NUMBER` | WhatsApp bookings (digits only, intl.)    | `2347073874943`      |
| `WHATSAPP_DISPLAY`| WhatsApp number shown on the site         | `+234 707 387 4943`  |
| `SITE_URL`        | Final website domain (used for SEO)       | `https://www.nice-mason.com` |
| `SOCIALS`         | Instagram / Facebook / X profile links    | placeholders         |

### 3. Edit room prices & details

**Option A — the admin page (easiest):**

1. Visit **`/admin`** (e.g. `https://yourdomain.com/admin`).
2. Enter the admin password.
3. Edit any room's name, price or description and press **Save changes**.
   The public site updates immediately.

**Admin password:** the default is **`nicemason-admin`**.
Change it by setting the `ADMIN_PASSWORD` environment variable
(e.g. in a `.env.local` file: `ADMIN_PASSWORD=your-secret-here`), or by editing
the fallback in [`app/api/rooms/route.ts`](app/api/rooms/route.ts).
**Please change it before going live.**

> How it persists: the admin page saves to the local JSON file `data/rooms.json`
> through a small API route. This is simple and reliable on any normal Node
> server. On serverless hosts (Vercel/Netlify) the file system is read-only, so
> there edits should be made via Option B and redeployed.

**Option B — edit the data file directly:**

Open [`data/rooms.json`](data/rooms.json). Each room looks like:

```json
{
  "id": "vip-suite",
  "name": "VIP Suite",
  "price": 150000,
  "description": "Our flagship suite…",
  "image": "/images/room-vip-suite.jpg",
  "features": ["Separate lounge", "King bed"]
}
```

Change `price` (plain number, no commas — the site formats it as ₦150,000),
`name`, `description` or `features` and save. To change a room photo, drop a
new image into `public/images/` and update the `image` path.

---

## Booking flow

- The **booking widget** (hero + contact section) lets guests pick check-in /
  check-out dates and guest count.
- Those selections are injected into **every** "Book via WhatsApp" and
  "Book via Email" button, e.g.
  `Hello Nice-Mason Serene and Suites, I'd like to book the VIP Suite (₦150,000/night) from Fri 10 Jul 2026 to Sun 12 Jul 2026 for 2 guests.`
- The floating green button (bottom-right) opens a general WhatsApp chat.

## Project structure

```
lib/constants.ts       ← contacts, booking email, site URL, socials
data/rooms.json        ← room names, prices, descriptions, images
lib/booking.ts         ← WhatsApp / mailto link builders
components/            ← Navbar, HeroSlider, BookingWidget, RoomCard, Gallery, …
app/page.tsx           ← the one-page site
app/admin/page.tsx     ← password-protected pricing admin
app/api/rooms/route.ts ← reads/writes data/rooms.json
app/layout.tsx         ← SEO metadata, Open Graph, JSON-LD hotel schema
app/sitemap.ts + robots.ts
public/images/         ← optimised hotel photos (hero, rooms, gallery)
```

## Deploying (static upload — works on any shared hosting)

The site is a **static export**: `npm run build` produces plain HTML/CSS/JS
in the `out/` folder. No Node.js needed on the server.

1. On your computer: `npm run build` (then optionally
   `node scripts/optimize-images.mjs` after adding new photos, before building).
2. Zip the **contents** of the `out/` folder.
3. In cPanel **File Manager**, empty `public_html`, upload the zip there and
   **Extract** it. Delete the zip afterwards.
4. First time only: cPanel → **SSL/TLS Status** → Run AutoSSL for HTTPS.

**Changing prices:** edit [`data/rooms.json`](data/rooms.json), rebuild
(step 1) and re-upload (steps 2–3). The `/admin` page and its API need a
Node.js server, so they're parked in [`server-mode/`](server-mode/README.md)
with instructions to re-enable them if the site ever moves to Node hosting.

## SEO

Metadata, Open Graph/Twitter cards, JSON-LD `Hotel` structured data,
`sitemap.xml` and `robots.txt` are all generated. Before launch, set the real
domain in `SITE_URL` (`lib/constants.ts`).
