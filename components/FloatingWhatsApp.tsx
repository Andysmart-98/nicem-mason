"use client";

import { motion } from "framer-motion";
import { generalWhatsAppLink } from "@/lib/booking";
import { WhatsAppIcon } from "./RoomCard";

/** Fixed WhatsApp chat button, visible on every page. */
export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={generalWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp to book a room"
      initial={{ opacity: 0, scale: 0, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-6 right-6 z-[60] flex items-center gap-3 rounded-full bg-[#25D366] p-4 text-white shadow-2xl shadow-black/30"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" aria-hidden="true" />
      <WhatsAppIcon className="relative h-7 w-7" />
      <span className="relative hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-500 group-hover:max-w-[130px] group-hover:pr-1 sm:block">
        Chat with us
      </span>
    </motion.a>
  );
}
