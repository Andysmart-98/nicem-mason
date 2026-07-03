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

## Deploying to Truehost (cPanel Node.js)

The site needs Node.js hosting (it server-renders pages and the admin page
writes to `data/rooms.json`). On Truehost, choose a plan that includes the
cPanel **"Setup Node.js App"** feature, then:

1. **Get the code onto the server.** In cPanel open **Git™ Version Control →
   Create**, paste the repo URL
   `https://github.com/Andysmart-98/nicem-mason.git` and clone it into a
   folder such as `nicem-mason`. (Alternative: upload a ZIP of the project
   through File Manager and extract it.)
2. **Create the app.** cPanel → **Setup Node.js App → Create Application**:
   - Node.js version: **18 or newer** (pick the highest available)
   - Application mode: **Production**
   - Application root: the folder you cloned into (e.g. `nicem-mason`)
   - Application URL: your domain (e.g. `nice-mason.com`)
   - Application startup file: **`server.js`**
3. **Add the admin password.** In the same screen, add an environment
   variable: name `ADMIN_PASSWORD`, value = your secret password.
4. **Install & build.** Copy the "Enter to the virtual environment" command
   shown at the top of the app screen, open cPanel → **Terminal**, paste it,
   then run:
   ```bash
   npm install --include=dev
   npm run build
   ```
   (`--include=dev` matters: Production mode otherwise skips the build tools.)
5. **Start it.** Back in Setup Node.js App, click **Restart**. Visit your
   domain — the site should be live.
6. **Enable HTTPS.** cPanel → **SSL/TLS Status** → Run AutoSSL for the domain.

**Updating the site later:** push changes to GitHub, then in cPanel →
Git Version Control → **Pull or Deploy → Update from Remote**, re-run
`npm run build` in the terminal (step 4) and **Restart** the app.
Room-price edits made through `/admin` don't need any of this — they save
directly on the server.

## SEO

Metadata, Open Graph/Twitter cards, JSON-LD `Hotel` structured data,
`sitemap.xml` and `robots.txt` are all generated. Before launch, set the real
domain in `SITE_URL` (`lib/constants.ts`).
