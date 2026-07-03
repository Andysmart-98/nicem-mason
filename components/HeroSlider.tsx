"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { HOTEL_CITY, HOTEL_NAME } from "@/lib/constants";
import BookingWidget from "./BookingWidget";

const SLIDE_DURATION = 6500;

const slides = [
  {
    src: "/images/hero-1.jpg",
    alt: "Special Mason Luxury room with signature Nice-Mason pillows and leather-panelled headboard",
    tagline: "Where serenity meets modern luxury",
  },
  {
    src: "/images/hero-2.jpg",
    alt: "The in-house restaurant with marble floors and elegant dining seats",
    tagline: "Fine dining, right downstairs",
  },
  {
    src: "/images/hero-3.jpg",
    alt: "Outdoor swimming pool beside a green relaxation lawn",
    tagline: "Unwind by our sparkling pool",
  },
  {
    src: "/images/hero-4.jpg",
    alt: "Mason Luxury room with work desk, smart TV and warm wood finishes",
    tagline: "Rooms designed around your comfort",
  },
];

export default function HeroSlider() {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((dir: number) => {
    setIndex(([i]) => [(i + dir + slides.length) % slides.length, dir]);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => go(1), SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [paused, go]);

  const slide = slides[index];

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label={`${HOTEL_NAME} highlights`}
      className="relative h-svh min-h-[600px] w-full overflow-hidden bg-navy-900"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        if (touchX.current !== null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        }
        touchX.current = null;
        setPaused(false);
      }}
    >
      {/* Slides */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          aria-roledescription="slide"
          aria-label={`Slide ${index + 1} of ${slides.length}`}
        >
          {/* Ken Burns zoom */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1 }}
            animate={{ scale: 1.12 }}
            transition={{ duration: SLIDE_DURATION / 1000 + 1.5, ease: "linear" }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/40 to-navy-950/30" />
        </motion.div>
      </AnimatePresence>

      {/* Content overlay */}
      <div className="container-site relative z-10 flex h-full flex-col justify-center pb-40 pt-24 sm:pb-44">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="heading-kicker mb-4 !text-brown-200"
        >
          {HOTEL_CITY}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Nice-Mason
          <span className="block text-brown-200">Serene &amp; Suites</span>
        </motion.h1>

        <div className="mt-5 h-8 sm:h-9" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
              className="text-lg font-medium text-white/85 sm:text-2xl"
            >
              {slide.tagline}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href="#rooms"
            className="rounded-full bg-brown-500 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-brown-900/40 transition-all hover:-translate-y-1 hover:bg-brown-400"
          >
            Book Now
          </a>
          <a
            href="#about"
            className="rounded-full border-2 border-white/40 px-8 py-[14px] text-sm font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-1 hover:border-white hover:bg-white/10"
          >
            Explore
          </a>
        </motion.div>
      </div>

      {/* Slide controls: dots + prev/next arrows */}
      <div className="absolute inset-x-0 bottom-8 z-10 md:bottom-60 lg:bottom-44">
        <div className="container-site flex items-center justify-between">
          <div className="flex items-center gap-3" role="tablist" aria-label="Slides">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex([i, i > index ? 1 : -1])}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-brown-300" : "w-2.5 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>

          <div className="hidden gap-3 sm:flex">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur transition-all hover:bg-white/20"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur transition-all hover:bg-white/20"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Booking widget overlapping the hero bottom */}
      <div className="absolute inset-x-0 bottom-6 z-20">
        <div className="container-site">
          <BookingWidget variant="hero" />
        </div>
      </div>
    </section>
  );
}
