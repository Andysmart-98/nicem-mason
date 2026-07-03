import { format } from "date-fns";
import { BOOKING_EMAIL, HOTEL_NAME, WHATSAPP_NUMBER, formatNaira } from "./constants";
import type { Room } from "./types";

export interface BookingSelection {
  checkIn?: Date;
  checkOut?: Date;
  guests: number;
}

function formatDate(date?: Date): string {
  return date ? format(date, "EEE d MMM yyyy") : "[date not selected]";
}

function stayDetails({ checkIn, checkOut, guests }: BookingSelection): string {
  return `from ${formatDate(checkIn)} to ${formatDate(checkOut)} for ${guests} guest${guests > 1 ? "s" : ""}`;
}

/** wa.me link with a pre-filled message for a specific room. */
export function roomWhatsAppLink(room: Room, selection: BookingSelection): string {
  const message = `Hello ${HOTEL_NAME}, I'd like to book the ${room.name} (${formatNaira(room.price)}/night) ${stayDetails(selection)}. Please confirm availability.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** wa.me link for a general enquiry (floating button / booking widget). */
export function generalWhatsAppLink(selection?: BookingSelection): string {
  const message = selection
    ? `Hello ${HOTEL_NAME}, I'd like to make a reservation ${stayDetails(selection)}. Please share availability and rates.`
    : `Hello ${HOTEL_NAME}, I'd like to make an enquiry about booking a room.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** mailto: link with pre-filled subject and body for a specific room. */
export function roomEmailLink(room: Room, selection: BookingSelection): string {
  const subject = `Booking request — ${room.name} | ${HOTEL_NAME}`;
  const body = `Hello ${HOTEL_NAME},

I would like to book the ${room.name} (${formatNaira(room.price)}/night) ${stayDetails(selection)}.

Name:
Phone:

Please confirm availability and payment details.

Thank you.`;
  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** mailto: link for a general booking enquiry. */
export function generalEmailLink(selection?: BookingSelection): string {
  const subject = `Booking enquiry | ${HOTEL_NAME}`;
  const body = selection
    ? `Hello ${HOTEL_NAME},\n\nI would like to make a reservation ${stayDetails(selection)}.\n\nThank you.`
    : `Hello ${HOTEL_NAME},\n\nI would like to enquire about booking a room.\n\nThank you.`;
  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
