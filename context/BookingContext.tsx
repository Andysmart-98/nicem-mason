"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { BookingSelection } from "@/lib/booking";

interface BookingContextValue extends BookingSelection {
  setCheckIn: (date?: Date) => void;
  setCheckOut: (date?: Date) => void;
  setGuests: (guests: number) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

/**
 * Shares the guest's selected check-in/check-out dates and guest count
 * between the booking widget, every room card and the contact section,
 * so all WhatsApp/email links include the same stay details.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState(2);

  const value = useMemo(
    () => ({ checkIn, checkOut, guests, setCheckIn, setCheckOut, setGuests }),
    [checkIn, checkOut, guests]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
