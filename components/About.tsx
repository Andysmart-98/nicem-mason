"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const stats = [
  { value: "5", label: "Room categories" },
  { value: "24/7", label: "Guest service" },
  { value: "★★★★★", label: "Premium comfort" },
];

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-white py-24 lg:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="heading-kicker mb-3">About us</p>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-navy-800 sm:text-4xl lg:text-5xl">
              A serene escape in the heart of{" "}
              <span className="text-brown-500">Benin City</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 text-base leading-relaxed text-navy-900/70 sm:text-lg">
              Nice-Mason Serene and Suites blends contemporary design with warm Nigerian
              hospitality. From our signature suites finished in rich wood and marble to
              our poolside lawn, in-house restaurant and lounge, every detail is crafted
              so you can rest, work and celebrate in style.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <dl className="mt-10 grid grid-cols-3 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="border-l-2 border-brown-300 pl-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-extrabold text-navy-800 sm:text-3xl">{s.value}</dd>
                  <dd className="mt-1 text-xs font-medium uppercase tracking-wider text-navy-900/60">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative">
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/20"
          >
            <Image
              src="/images/gallery-lounge.jpg"
              alt="The Nice-Mason lounge with ambient lighting and plush seating"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-8 -left-4 hidden w-52 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block lg:-left-10 lg:w-64"
          >
            <div className="relative aspect-square">
              <Image
                src="/images/gallery-corridor.jpg"
                alt="Warmly lit corridor with marble floors"
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
