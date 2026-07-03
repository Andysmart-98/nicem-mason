"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Room } from "@/lib/types";
import { formatNaira } from "@/lib/constants";
import { roomEmailLink, roomWhatsAppLink } from "@/lib/booking";
import { useBooking } from "@/context/BookingContext";

export default function RoomCard({ room, index }: { room: Room; index: number }) {
  const { checkIn, checkOut, guests } = useBooking();
  const selection = { checkIn, checkOut, guests };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-navy-50 bg-white shadow-lg shadow-navy-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy-900/15"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={room.image}
          alt={`${room.name} at Nice-Mason Serene and Suites`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent opacity-70" />
        <p className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-sm font-extrabold text-navy-800 shadow-lg">
          {formatNaira(room.price)}
          <span className="font-medium text-navy-900/60"> / night</span>
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-bold tracking-tight text-navy-800 sm:text-2xl">{room.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-900/70">{room.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${room.name} features`}>
          {room.features.map((f) => (
            <li
              key={f}
              className="rounded-full bg-brown-50 px-3 py-1 text-[11px] font-semibold text-brown-600"
            >
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href={roomWhatsAppLink(room, selection)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold uppercase tracking-wide text-white transition-all hover:-translate-y-0.5 hover:brightness-110 sm:text-[13px]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={roomEmailLink(room, selection)}
            className="flex items-center justify-center gap-2 rounded-full bg-navy-700 px-4 py-3 text-xs font-bold uppercase tracking-wide text-white transition-all hover:-translate-y-0.5 hover:bg-navy-600 sm:text-[13px]"
          >
            <MailIcon className="h-4 w-4" />
            Email
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.1 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      <path d="M12.05 2C6.6 2 2.17 6.42 2.17 11.87c0 1.74.46 3.44 1.32 4.94L2.1 22l5.32-1.4a9.87 9.87 0 0 0 4.63 1.18h.01c5.44 0 9.87-4.43 9.87-9.88A9.82 9.82 0 0 0 19.05 4.9 9.8 9.8 0 0 0 12.05 2Zm0 18.11a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.16.83.85-3.07-.2-.32a8.2 8.2 0 0 1-1.25-4.35c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22Z" />
    </svg>
  );
}

export function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
