"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const photos = [
  { src: "/images/gallery-pool.jpg", alt: "Outdoor swimming pool beside the green relaxation lawn", tall: true },
  { src: "/images/gallery-restaurant.jpg", alt: "In-house restaurant with marble floors and elegant seating" },
  { src: "/images/gallery-vip-tv-wall.jpg", alt: "VIP Suite marble TV feature wall" },
  { src: "/images/gallery-lounge.jpg", alt: "Bar and lounge with ambient evening lighting" },
  { src: "/images/gallery-dining.jpg", alt: "Freshly served meals in the restaurant", tall: true },
  { src: "/images/gallery-special-luxury.jpg", alt: "Special Mason Luxury room details" },
  { src: "/images/gallery-corridor.jpg", alt: "Warmly lit hotel corridor with marble floors" },
  { src: "/images/gallery-mason-luxury.jpg", alt: "Mason Luxury room interior" },
  { src: "/images/gallery-vip-suite-2.jpg", alt: "VIP Suite bedroom" },
  { src: "/images/gallery-business-executive.jpg", alt: "Business Executive room" },
  { src: "/images/gallery-mason-deluxe.jpg", alt: "Mason Deluxe room with velvet headboard" },
  { src: "/images/gallery-vip-suite-4.jpg", alt: "VIP Suite living area" },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) => setActive((i) => (i === null ? null : (i + dir + photos.length) % photos.length)),
    []
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, step]);

  return (
    <section id="gallery" className="bg-white py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          kicker="Gallery"
          title="A glimpse inside Nice-Mason"
          intro="Wander through our suites, pool, restaurant and lounge — then come experience them in person."
        />

        <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>button]:mb-4">
          {photos.map((photo, i) => (
            <motion.button
              key={photo.src}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group relative block w-full overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-500"
              aria-label={`Open photo: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={photo.tall ? 1066 : 533}
                sizes="(max-width: 768px) 50vw, 25vw"
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-950/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-left text-xs font-semibold text-white">{photo.alt}</span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={photos[active].alt}
            onClick={close}
          >
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[active].src}
                alt={photos[active].alt}
                width={1600}
                height={1067}
                sizes="90vw"
                className="mx-auto max-h-[80vh] w-auto rounded-xl object-contain"
                priority
              />
              <p className="mt-3 text-center text-sm font-medium text-white/80">{photos[active].alt}</p>
            </motion.div>

            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15 sm:left-6"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15 sm:right-6"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
