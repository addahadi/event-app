// components/EventManager_solution.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { events as initialEvents, type Event } from "@/lib/events";
import { loadEvents, saveEvents } from "@/lib/storage";

function today() {
  return new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
}

export default function EventManagerSolution() {
  // 1. Events in state (source of truth), starting from the shared data
  const [events, setEvents] = useState<Event[]>(initialEvents);

  // 2. On first load in the browser: restore saved events from localStorage
  //    (useEffect because localStorage doesn't exist on the server)
  useEffect(() => {
    const saved = loadEvents();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage (external system)
    if (saved) setEvents(saved);
  }, []);

  // 3. Every change goes through here: update state AND save to localStorage
  function updateEvents(next: Event[]) {
    setEvents(next);
    saveEvents(next);
  }

  // 4. Live search: query is state, filtered is computed on each render
  const [query, setQuery] = useState("");
  const filtered = events.filter((event) =>
    event.title.toLowerCase().includes(query.toLowerCase())
  );

  // 5. Add a new event (title + date picker)
  const [title, setTitle] = useState("");
  // Starts empty: Next.js can't use "today" while pre-building the page,
  // so we only compute today() when the form is submitted.
  const [date, setDate] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const newEvent: Event = {
      id: Date.now(),
      title: title.trim(),
      date: date || today(), // no date picked -> today
      location: "TBA",
      description: "No description yet.",
    };
    updateEvents([...events, newEvent]);
    setTitle("");
    setDate("");
  }

  // 6. Delete an event
  function handleDelete(id: number) {
    updateEvents(events.filter((event) => event.id !== id));
  }

  return (
    <div className="space-y-4">
      <input
        className="w-full rounded-lg border p-3"
        placeholder="Search events..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
        <input
          className="min-w-0 flex-1 rounded-lg border p-3"
          placeholder="New event title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="date"
          className="rounded-lg border p-3"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-500 px-4 py-3 font-semibold text-white"
        >
          Add
        </button>
      </form>

      {filtered.length === 0 ? (
        <p className="py-6 text-center text-gray-500">No results found</p>
      ) : (
        <ul className="space-y-2">
          {filtered.map((event) => (
            <li key={event.id} className="flex gap-2">
              {/* Each card is a Link to its own page: /events/1, /events/2 ... */}
              <Link
                href={`/events/${event.id}`}
                className="flex flex-1 justify-between rounded-lg border p-3 hover:border-sky-500"
              >
                <span>{event.title}</span>
                <span className="text-gray-500">{event.date}</span>
              </Link>
              <button
                onClick={() => handleDelete(event.id)}
                className="rounded-lg border px-3 text-red-500 hover:bg-red-50"
                aria-label={`Delete ${event.title}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
