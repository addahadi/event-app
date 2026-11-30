// app/events/[id]/page.tsx  ->  URLs: /events/1, /events/2, /events/3 ...
// [id] in the folder name = a DYNAMIC segment. Whatever is in the URL ends up in params.id
import Link from "next/link";
import { notFound } from "next/navigation";
import { events, getEventById } from "@/lib/events";

// Tell Next.js which ids exist, so these pages can be pre-built at build time.
export function generateStaticParams() {
  return events.map((event) => ({ id: String(event.id) }));
}

// ⚠️ Next.js 15+: params is a Promise -> the page is async and we `await` it.
// (Old tutorials write params.id directly: that does NOT work anymore.)
export default async function EventDetailPage({
  params,
}: PageProps<"/events/[id]">) {
  const { id } = await params; // id is always a STRING ("2"), not a number

  const event = getEventById(Number(id));

  // Unknown id (e.g. /events/999) -> show app/events/[id]/not-found.tsx
  if (!event) notFound();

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
