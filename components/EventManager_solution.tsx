// components/EventManager_solution.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { events as initialEvents, type Event } from "@/lib/events";

export default function EventManagerSolution() {
  // 1. Events in state (source of truth), starting from the shared data
  const [events, setEvents] = useState<Event[]>(initialEvents);

  // 2. Live search: query is state, filtered is computed on each render
  const [query, setQuery] = useState("");
  const filtered = events.filter((event) =>
    event.title.toLowerCase().includes(query.toLowerCase())
  );

  // 3. Add a new event
  const [title, setTitle] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const newEvent: Event = {
      id: Date.now(),
      title: title.trim(),
      date: new Date().toISOString().slice(0, 10),
      location: "TBA",
      description: "No description yet.",
    };
    setEvents([...events, newEvent]);
    setTitle("");
  }

  return (
    <div className="space-y-4">
      <input
        className="w-full rounded-lg border p-3"
        placeholder="Search events..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          className="flex-1 rounded-lg border p-3"
          placeholder="New event title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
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
            <li key={event.id}>
              {/* Each card is now a Link to its own page: /events/1, /events/2 ... */}
              <Link
                href={`/events/${event.id}`}
                className="flex justify-between rounded-lg border p-3 hover:border-sky-500"
              >
                <span>{event.title}</span>
                <span className="text-gray-500">{event.date}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
