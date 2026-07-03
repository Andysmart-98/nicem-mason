/**
 * Central place for every contact detail and site-wide constant.
 * Update the values here and they change across the whole website.
 */

export const HOTEL_NAME = "Nice-Mason Serene and Suites";
export const HOTEL_TAGLINE = "Where serenity meets modern luxury";
export const HOTEL_CITY = "Benin City, Nigeria";
export const HOTEL_ADDRESS = "Benin City, Edo State, Nigeria";

/** Phone number for voice calls (displayed + tel: link). */
export const PHONE_DISPLAY = "0705 164 4020";
export const PHONE_TEL = "+2347051644020";

/** WhatsApp number in international format, digits only (used in wa.me links). */
export const WHATSAPP_NUMBER = "2347073874943";
export const WHATSAPP_DISPLAY = "+234 707 387 4943";

/** Booking email — used by every "Book via Email" button and the footer. */
export const BOOKING_EMAIL = "info@nice-mason.com";

/**
 * Public URL of the deployed website (used for SEO: sitemap, canonical,
 * Open Graph). Change it if the final domain is different.
 */
export const SITE_URL = "https://www.nice-mason.com";

/** Social profiles (fill in real handles when available). */
export const SOCIALS = {
  instagram: "https://instagram.com/nicemasonhotel",
  facebook: "https://facebook.com/nicemasonhotel",
  x: "https://x.com/nicemasonhotel",
};

/** Format a number as Nigerian Naira with comma separators, e.g. ₦150,000. */
export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
