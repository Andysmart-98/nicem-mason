"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Room } from "@/lib/types";
import { formatNaira, HOTEL_NAME } from "@/lib/constants";

/**
 * Simple password-protected admin panel for editing room names, prices
 * and descriptions. Changes are saved to data/rooms.json through the
 * /api/rooms route and appear on the site immediately.
 */
export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [status, setStatus] = useState<{ kind: "idle" | "saving" | "ok" | "error"; message?: string }>({
    kind: "idle",
  });

  useEffect(() => {
    fetch("/api/rooms")
      .then((r) => r.json())
      .then((data) => setRooms(data.rooms ?? []))
      .catch(() => setStatus({ kind: "error", message: "Could not load room data." }));
  }, []);

  const updateRoom = (index: number, patch: Partial<Room>) => {
    setRooms((prev) => prev.map((room, i) => (i === index ? { ...room, ...patch } : room)));
  };

  const save = async () => {
    setStatus({ kind: "saving" });
    try {
      const res = await fetch("/api/rooms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, rooms }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) setAuthed(false);
        setStatus({ kind: "error", message: data.error ?? "Save failed." });
        return;
      }
      setStatus({ kind: "ok", message: "Saved! Changes are live on the website." });
    } catch {
      setStatus({ kind: "error", message: "Network error — please try again." });
    }
  };

  if (!authed) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-navy-900 px-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (password.trim()) setAuthed(true);
          }}
          className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl"
        >
          <h1 className="text-xl font-extrabold text-navy-800">Admin — {HOTEL_NAME}</h1>
          <p className="mt-2 text-sm text-navy-900/60">
            Enter the admin password to edit rooms and pricing.
          </p>
          <label htmlFor="admin-password" className="mt-6 block text-xs font-semibold uppercase tracking-widest text-brown-500">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            className="mt-2 w-full rounded-xl border border-navy-100 px-4 py-3 text-sm outline-none focus:border-navy-500 focus:ring-2 focus:ring-navy-100"
          />
          <button
            type="submit"
            className="mt-5 w-full rounded-xl bg-navy-700 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-600"
          >
            Continue
          </button>
          <p className="mt-4 text-center text-xs text-navy-900/50">
            The password is checked when you save changes.
          </p>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-svh bg-cream pb-24">
      <header className="bg-navy-800 py-8 text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold sm:text-2xl">Room & Pricing Admin</h1>
            <p className="mt-1 text-sm text-navy-100/70">
              Edit names, prices (₦ per night) and descriptions, then press Save.
            </p>
          </div>
          <Link href="/" className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10">
            ← Back to website
          </Link>
        </div>
      </header>

      <div className="container-site mt-10 space-y-6">
        {rooms.map((room, i) => (
          <section key={room.id} className="rounded-3xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={`name-${room.id}`} className="block text-xs font-semibold uppercase tracking-widest text-brown-500">
                  Room name
                </label>
                <input
                  id={`name-${room.id}`}
                  value={room.name}
                  onChange={(e) => updateRoom(i, { name: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-navy-100 px-4 py-3 text-sm font-semibold text-navy-800 outline-none focus:border-navy-500 focus:ring-2 focus:ring-navy-100"
                />
              </div>
              <div>
                <label htmlFor={`price-${room.id}`} className="block text-xs font-semibold uppercase tracking-widest text-brown-500">
                  Price per night (₦) — currently {formatNaira(room.price)}
                </label>
                <input
                  id={`price-${room.id}`}
                  type="number"
                  min={0}
                  step={1000}
                  value={room.price}
                  onChange={(e) => updateRoom(i, { price: Number(e.target.value) })}
                  className="mt-2 w-full rounded-xl border border-navy-100 px-4 py-3 text-sm font-semibold text-navy-800 outline-none focus:border-navy-500 focus:ring-2 focus:ring-navy-100"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`desc-${room.id}`} className="block text-xs font-semibold uppercase tracking-widest text-brown-500">
                  Description
                </label>
                <textarea
                  id={`desc-${room.id}`}
                  value={room.description}
                  onChange={(e) => updateRoom(i, { description: e.target.value })}
                  rows={3}
                  className="mt-2 w-full rounded-xl border border-navy-100 px-4 py-3 text-sm text-navy-800 outline-none focus:border-navy-500 focus:ring-2 focus:ring-navy-100"
                />
              </div>
            </div>
          </section>
        ))}

        <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-4 rounded-2xl border border-navy-100 bg-white/95 p-4 shadow-xl backdrop-blur">
          <button
            type="button"
            onClick={save}
            disabled={status.kind === "saving"}
            className="rounded-full bg-brown-500 px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-brown-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status.kind === "saving" ? "Saving…" : "Save changes"}
          </button>
          {status.kind === "ok" && <p className="text-sm font-semibold text-green-700">{status.message}</p>}
          {status.kind === "error" && <p className="text-sm font-semibold text-red-600">{status.message}</p>}
        </div>
      </div>
    </main>
  );
}
