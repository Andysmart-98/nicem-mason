import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import {
  HOTEL_NAME,
  HOTEL_TAGLINE,
  HOTEL_ADDRESS,
  PHONE_TEL,
  SITE_URL,
} from "@/lib/constants";
import roomsData from "@/data/rooms.json";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const description =
  "Nice-Mason Serene and Suites is a luxury hotel in Benin City, Nigeria offering elegant rooms and suites, a swimming pool, restaurant and bar. Book from ₦40,000/night via WhatsApp or email.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${HOTEL_NAME} — Luxury Hotel in Benin City, Nigeria`,
    template: `%s | ${HOTEL_NAME}`,
  },
  description,
  keywords: [
    "hotel in Benin City",
    "Nice-Mason Serene and Suites",
    "luxury hotel Benin City",
    "luxury accommodation Nigeria",
    "hotel booking Benin City",
    "suites in Benin City",
    "best hotel Edo State",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: HOTEL_NAME,
    title: `${HOTEL_NAME} — Luxury Hotel in Benin City, Nigeria`,
    description,
    images: [
      {
        url: "/images/hero-1.jpg",
        width: 1200,
        height: 800,
        alt: `A luxury room at ${HOTEL_NAME}, Benin City`,
      },
    ],
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: `${HOTEL_NAME} — Luxury Hotel in Benin City, Nigeria`,
    description,
    images: ["/images/hero-1.jpg"],
  },
  robots: { index: true, follow: true },
};

function hotelJsonLd() {
  const prices = roomsData.rooms.map((r) => r.price);
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_NAME,
    slogan: HOTEL_TAGLINE,
    description,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero-1.jpg`,
    telephone: PHONE_TEL,
    priceRange: `₦${Math.min(...prices).toLocaleString()} - ₦${Math.max(...prices).toLocaleString()} per night`,
    currenciesAccepted: "NGN",
    address: {
      "@type": "PostalAddress",
      streetAddress: HOTEL_ADDRESS,
      addressLocality: "Benin City",
      addressRegion: "Edo State",
      addressCountry: "NG",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Swimming Pool", value: true },
      { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
      { "@type": "LocationFeatureSpecification", name: "Bar & Lounge", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "24/7 Security", value: true },
    ],
    makesOffer: roomsData.rooms.map((room) => ({
      "@type": "Offer",
      name: room.name,
      description: room.description,
      price: room.price,
      priceCurrency: "NGN",
      itemOffered: { "@type": "HotelRoom", name: room.name },
    })),
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd()) }}
        />
        {children}
      </body>
    </html>
  );
}
