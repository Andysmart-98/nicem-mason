# Server-mode features (parked)

These folders (`admin/`, `api/`) power the password-protected `/admin`
pricing page. They require Node.js hosting, so they are excluded from the
static export the site currently uses.

To re-enable them on a Node.js host:

1. Move `server-mode/admin` back to `app/admin` and `server-mode/api` back to `app/api`.
2. In `next.config.mjs` remove `output: "export"` (and `trailingSlash` /
   `images.unoptimized` if you want the image optimizer back).
3. In `app/page.tsx` restore reading `data/rooms.json` with `fs` and
   `export const dynamic = "force-dynamic"` so admin edits show instantly.
4. Deploy with `server.js` as the startup file (see the main README).

Until then, edit prices in `data/rooms.json` and rebuild (`npm run build`),
then re-upload the `out/` folder.
