// lib/events.ts
// One shared place for our events data.
// Before: the events lived inside useState in EventManager, so no other page could see them.
// Now: the Events list AND the event detail page (/events/[id]) can both import them.

export type Event = {
  id: number;
  title: string;
  date: string; // "YYYY-MM-DD"
  location: string;
  description: string;
};

export const events: Event[] = [
  {
    id: 1,
    title: "Hackathon",
    date: "2026-12-05",
    location: "Main Amphitheater",
    description:
      "24 hours to build something cool with your team. Food, mentors and prizes included.",
  },
  {
    id: 2,
    title: "Next.js Workshop",
    date: "2026-12-12",
    location: "Online (Google Meet)",
    description:
      "Hands-on session on the App Router: pages, layouts, navigation and dynamic routes.",
  },
  {
    id: 3,
    title: "Career Day",
    date: "2026-12-20",
    location: "Library Hall",
    description:
      "Meet companies, get your CV reviewed and learn what recruiters look for.",
  },
];

export function getEventById(id: number): Event | undefined {
  return events.find((event) => event.id === id);
}
