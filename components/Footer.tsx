import {
  BOOKING_EMAIL,
  HOTEL_ADDRESS,
  HOTEL_NAME,
  PHONE_DISPLAY,
  PHONE_TEL,
  SOCIALS,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from "@/lib/constants";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#rooms", label: "Rooms & Suites" },
  { href: "#amenities", label: "Amenities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact & Booking" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 pb-10 pt-20 text-white">
      <div className="container-site">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-brown-300 text-lg font-extrabold text-brown-200">
                NM
              </span>
              <span className="text-lg font-bold">{HOTEL_NAME}</span>
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-navy-100/70">
              A luxury hotel in Benin City offering serene rooms and suites, an outdoor
              pool, restaurant, bar and warm Nigerian hospitality.
            </p>
            <ul className="mt-6 flex gap-3" aria-label="Social media">
              {[
                { name: "Instagram", href: SOCIALS.instagram, icon: <><rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" /><circle cx="12" cy="12" r="4" strokeWidth="2" /><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" /></> },
                { name: "Facebook", href: SOCIALS.facebook, icon: <path d="M14 8.5V7a2 2 0 0 1 2-2h1.5V2H15a5 5 0 0 0-5 5v1.5H7.5V12H10v10h4V12h2.8l.7-3.5H14Z" strokeWidth="2" strokeLinejoin="round" /> },
                { name: "X (Twitter)", href: SOCIALS.x, icon: <path d="M4 4l7.2 9.3L4.4 20h2.6l5.4-5.2L16.8 20H20l-7.5-9.7L18.9 4h-2.6l-4.9 4.7L7.2 4H4Z" strokeWidth="2" strokeLinejoin="round" /> },
              ].map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all hover:-translate-y-0.5 hover:border-brown-300 hover:text-brown-200"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-sm font-bold uppercase tracking-widest text-brown-200">Explore</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-navy-100/70 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-brown-200">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-navy-100/70">
              <li>
                <a href={`tel:${PHONE_TEL}`} className="transition-colors hover:text-white">
                  Calls: {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${BOOKING_EMAIL}`} className="break-all transition-colors hover:text-white">
                  {BOOKING_EMAIL}
                </a>
              </li>
              <li>{HOTEL_ADDRESS}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-center text-xs text-navy-100/50">
          © {new Date().getFullYear()} {HOTEL_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
