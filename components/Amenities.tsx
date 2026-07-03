"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const amenities = [
  {
    name: "Free High-Speed WiFi",
    description: "Stay connected in every room and public area.",
    icon: (
      <path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 20h.01" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    name: "Swimming Pool",
    description: "Outdoor pool with a sun lounge and poolside service.",
    icon: (
      <path d="M2 15c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0M2 19c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0M14 5v6M8 5v6M8 8h6M14 3.5a1.5 1.5 0 1 1 3 0M8 3.5a1.5 1.5 0 1 0-3 0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    name: "Restaurant",
    description: "Continental and Nigerian dishes served all day.",
    icon: (
      <path d="M5 3v18M5 3c2 0 3 2 3 4S7 11 5 11M5 3C3 3 2 5 2 7s1 4 3 4m12-8v7a3 3 0 0 0 3 3v8m0-18c-2 1-3 3.5-3 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    name: "Bar & Lounge",
    description: "Signature cocktails in a relaxed evening lounge.",
    icon: (
      <path d="M4 4h16l-6.5 8v6l2.5 2H8l2.5-2v-6L4 4Zm3 4h10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    name: "24/7 Power & Security",
    description: "Constant power supply with round-the-clock security.",
    icon: (
      <path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4Zm-1 13-2.5-2.5L10 11l1 1 3-3 1.5 1.5L11 15Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    name: "Room Service",
    description: "In-room dining and housekeeping on request.",
    icon: (
      <path d="M3 17h18M4 17a8 8 0 0 1 16 0M12 9V7m-2 0h4M2 21h20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    name: "Free Parking",
    description: "Secure on-site parking for all our guests.",
    icon: (
      <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 21v-4h6v4M9 7h4a2.5 2.5 0 0 1 0 5H9V7Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    name: "Air Conditioning",
    description: "Individually controlled cooling in every room.",
    icon: (
      <path d="M12 3v18M12 3l-3 3m3-3 3 3m-3 12-3 3m3-3 3 3M3 12h18M3 12l3-3m-3 3 3 3m12-3 3-3m-3 3 3 3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

export default function Amenities() {
  return (
    <section id="amenities" className="bg-navy-800 py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          light
          kicker="Amenities"
          title="Everything you need, under one roof"
          intro="Thoughtful facilities that make every stay effortless — whether you're here for business, family time or a weekend escape."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((a, i) => (
            <motion.li
              key={a.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brown-300/50 hover:bg-white/10"
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brown-500/20 text-brown-200 transition-colors group-hover:bg-brown-500 group-hover:text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  {a.icon}
                </svg>
              </span>
              <h3 className="text-base font-bold text-white">{a.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-100/80">{a.description}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
