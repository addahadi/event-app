// components/EventDetails.tsx
// Just displays an event. Used by the server page (built-in events)
// AND by LocalEventDetail (events added in the browser).
import Link from "next/link";
import type { Event } from "@/lib/events";

export default function EventDetails({ event }: { event: Event }) {
  return (
    <main className="mx-auto max-w-xl p-6">
      <Link href="/" className="text-sm text-sky-500 hover:underline">
        ← Back to Events
      </Link>

      <h1 className="mt-4 text-3xl font-bold">{event.title}</h1>

      <div className="mt-4 space-y-1 text-gray-500">
        <p>📅 {event.date}</p>
        <p>📍 {event.location}</p>
      </div>

      <p className="mt-6">{event.description}</p>
    </main>
  );
}
