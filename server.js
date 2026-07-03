/**
 * Startup file for cPanel / Passenger hosting (e.g. Truehost).
 * cPanel's "Setup Node.js App" expects a single entry file — this one
 * boots the production Next.js server. Run `npm run build` first.
 */
const { createServer } = require("http");
const next = require("next");

const port = process.env.PORT || 3000;
const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, () => {
    console.log(`Nice-Mason website ready on port ${port}`);
  });
});
