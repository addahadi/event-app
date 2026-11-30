// components/LocalEventDetail.tsx
// PROBLEM: events added with the form are saved in localStorage (in the browser).
// The server page can't read localStorage, so it doesn't know these events.
// SOLUTION: when the server can't find the event, this Client Component
// looks for it in localStorage once the page is in the browser.
"use client";

import { useEffect, useState } from "react";
import type { Event } from "@/lib/events";
import { loadEvents } from "@/lib/storage";
import EventDetails from "./EventDetails";
import EventNotFoundMessage from "./EventNotFoundMessage";

export default function LocalEventDetail({ id }: { id: string }) {
  // undefined = still looking, null = not found, Event = found
  const [event, setEvent] = useState<Event | null | undefined>(undefined);

  useEffect(() => {
    // Runs only in the browser, after the first render -> localStorage is available
    const saved = loadEvents() ?? [];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage (external system)
    setEvent(saved.find((e) => e.id === Number(id)) ?? null);
  }, [id]);

  if (event === undefined) {
    return <p className="p-6 text-center text-gray-500">Loading...</p>;
  }
  if (event === null) return <EventNotFoundMessage />;
  return <EventDetails event={event} />;
}
