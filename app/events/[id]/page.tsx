// app/events/[id]/page.tsx  ->  URLs: /events/1, /events/2, /events/3 ...
// [id] in the folder name = a DYNAMIC segment. Whatever is in the URL ends up in params.id
import { notFound } from "next/navigation";
import { events, getEventById } from "@/lib/events";
import EventDetails from "@/components/EventDetails";
import LocalEventDetail from "@/components/LocalEventDetail";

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

  // Not a number at all (e.g. /events/hello) -> definitely not an event
  if (!/^\d+$/.test(id)) notFound();

  const event = getEventById(Number(id));

  // Built-in event: render it on the server
  if (event) return <EventDetails event={event} />;

  // Not a built-in event: maybe the user added it -> check localStorage in the browser
  return <LocalEventDetail id={id} />;
}
