"use client";

import type { Room } from "@/lib/types";
import RoomCard from "./RoomCard";
import SectionHeading from "./SectionHeading";

export default function Rooms({ rooms }: { rooms: Room[] }) {
  return (
    <section id="rooms" className="bg-cream py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          kicker="Rooms & Suites"
          title="Find the room that fits your stay"
          intro="Every room includes complimentary Wi-Fi, air conditioning, a smart TV and daily housekeeping. Select your dates above, then book instantly via WhatsApp or email."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
