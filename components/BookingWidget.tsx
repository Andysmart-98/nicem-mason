"use client";

import { useEffect, useRef, useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import { useBooking } from "@/context/BookingContext";
import { generalWhatsAppLink } from "@/lib/booking";

/**
 * Check-in / check-out / guests selector. The chosen values are stored in
 * BookingContext so every "Book via WhatsApp / Email" button on the page
 * includes them automatically.
 */
export default function BookingWidget({ variant = "hero" }: { variant?: "hero" | "contact" }) {
  const { checkIn, checkOut, guests, setCheckIn, setCheckOut, setGuests } = useBooking();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const range: DateRange | undefined = checkIn ? { from: checkIn, to: checkOut } : undefined;

  const label = (d?: Date) => (d ? format(d, "d MMM yyyy") : "Select date");

  return (
    <div
      ref={wrapRef}
      className={`relative rounded-2xl p-4 shadow-2xl sm:p-5 ${
        variant === "hero"
          ? "hidden border border-white/15 bg-navy-900/80 backdrop-blur-md md:block"
          : "border border-navy-100 bg-white"
      }`}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FieldButton
          title="Check-in"
          value={label(checkIn)}
          onClick={() => setOpen((v) => !v)}
          expanded={open}
          light={variant === "hero"}
        />
        <FieldButton
          title="Check-out"
          value={label(checkOut)}
          onClick={() => setOpen((v) => !v)}
          expanded={open}
          light={variant === "hero"}
        />

        <div
          className={`rounded-xl border px-4 py-3 ${
            variant === "hero" ? "border-white/20 bg-white/5" : "border-navy-100 bg-navy-50/50"
          }`}
        >
          <label
            htmlFor={`guests-${variant}`}
            className={`block text-[10px] font-semibold uppercase tracking-widest ${
              variant === "hero" ? "text-brown-200" : "text-brown-500"
            }`}
          >
            Guests
          </label>
          <select
            id={`guests-${variant}`}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className={`mt-1 w-full bg-transparent text-sm font-semibold outline-none ${
              variant === "hero" ? "text-white [&>option]:text-navy-900" : "text-navy-800"
            }`}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} guest{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        <a
          href={generalWhatsAppLink({ checkIn, checkOut, guests })}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-xl bg-brown-500 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-brown-400"
        >
          Check availability
        </a>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={`absolute left-0 z-30 rounded-2xl border border-navy-100 bg-white p-4 shadow-2xl ${
              variant === "hero" ? "bottom-full mb-3" : "top-full mt-3"
            }`}
          >
            <DayPicker
              mode="range"
              numberOfMonths={2}
              selected={range}
              disabled={{ before: new Date() }}
              onSelect={(r) => {
                setCheckIn(r?.from);
                setCheckOut(r?.to);
                if (r?.from && r?.to) setOpen(false);
              }}
            />
            <p className="mt-1 border-t border-navy-50 pt-2 text-center text-xs text-navy-900/60">
              Pick your check-in date, then your check-out date.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FieldButton({
  title,
  value,
  onClick,
  expanded,
  light,
}: {
  title: string;
  value: string;
  onClick: () => void;
  expanded: boolean;
  light: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      aria-haspopup="dialog"
      className={`rounded-xl border px-4 py-3 text-left transition-colors ${
        light
          ? "border-white/20 bg-white/5 hover:border-brown-300"
          : "border-navy-100 bg-navy-50/50 hover:border-brown-400"
      }`}
    >
      <span
        className={`block text-[10px] font-semibold uppercase tracking-widest ${
          light ? "text-brown-200" : "text-brown-500"
        }`}
      >
        {title}
      </span>
      <span className={`mt-1 block text-sm font-semibold ${light ? "text-white" : "text-navy-800"}`}>{value}</span>
    </button>
  );
}
