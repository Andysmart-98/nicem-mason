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
import roomsData from "@/data/rooms.json";

// Static site: room data is baked in at build time from data/rooms.json.
// To change prices, edit that file and rebuild (see README).
export default function HomePage() {
  return (
    <BookingProvider>
      <Navbar />
      <main>
        <HeroSlider />
        <About />
        <Rooms rooms={roomsData.rooms} />
        <Amenities />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </BookingProvider>
  );
}
