"use client";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import BookingWidget from "./BookingWidget";
import { WhatsAppIcon, MailIcon } from "./RoomCard";
import { useBooking } from "@/context/BookingContext";
import { generalEmailLink, generalWhatsAppLink } from "@/lib/booking";
import {
  BOOKING_EMAIL,
  HOTEL_ADDRESS,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_DISPLAY,
} from "@/lib/constants";

export default function Contact() {
  const { checkIn, checkOut, guests } = useBooking();
  const selection = { checkIn, checkOut, guests };

  return (
    <section id="contact" className="bg-cream py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          kicker="Contact & Booking"
          title="Reserve your stay today"
          intro="Choose your dates, then reach us on WhatsApp, email or a quick phone call — we respond promptly."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-8 lg:col-span-2">
            <Reveal>
              <BookingWidget variant="contact" />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-3">
                <a
                  href={generalWhatsAppLink(selection)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366]/10 text-[#25D366]">
                    <WhatsAppIcon />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-navy-800">Book via WhatsApp</span>
                    <span className="text-sm text-navy-900/60">{WHATSAPP_DISPLAY}</span>
                  </span>
                </a>

                <a
                  href={generalEmailLink(selection)}
                  className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700">
                    <MailIcon />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-navy-800">Book via Email</span>
                    <span className="break-all text-sm text-navy-900/60">{BOOKING_EMAIL}</span>
                  </span>
                </a>

                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brown-50 text-brown-500">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.85 21 3 13.15 3 3.5a1 1 0 0 1 1-1H7.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.21 2.2Z" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-navy-800">Call us directly</span>
                    <span className="text-sm text-navy-900/60">{PHONE_DISPLAY}</span>
                  </span>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" strokeWidth="2" />
                      <circle cx="12" cy="10" r="2.5" strokeWidth="2" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-navy-800">Find us</span>
                    <span className="text-sm text-navy-900/60">{HOTEL_ADDRESS}</span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-3">
            <div className="h-full min-h-[420px] overflow-hidden rounded-3xl border border-navy-100 shadow-xl">
              <iframe
                title="Map showing the location of Nice-Mason Serene and Suites in Benin City, Nigeria"
                src="https://www.google.com/maps?q=Benin+City,+Edo+State,+Nigeria&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
