import fs from "node:fs/promises";
import path from "node:path";
import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Amenities from "@/components/Amenities";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { BookingProvider } from "@/context/BookingContext";
import type { RoomsData } from "@/lib/types";

// Re-read rooms.json on every request so admin edits show up immediately.
export const dynamic = "force-dynamic";

async function getRooms(): Promise<RoomsData> {
  const file = await fs.readFile(path.join(process.cwd(), "data", "rooms.json"), "utf-8");
  return JSON.parse(file) as RoomsData;
}

export default async function HomePage() {
  const { rooms } = await getRooms();

  return (
    <BookingProvider>
      <Navbar />
      <main>
        <HeroSlider />
        <About />
        <Rooms rooms={rooms} />
        <Amenities />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </BookingProvider>
  );
}
