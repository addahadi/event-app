// lib/storage.ts
// Small helpers to save/load events in the browser's localStorage.
// ⚠️ localStorage only exists in the BROWSER, so only call these from
// Client Components (inside useEffect or event handlers), never on the server.
import type { Event } from "./events";

const STORAGE_KEY = "cse-events";

export function loadEvents(): Event[] | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Event[]) : null;
  } catch {
    return null; // corrupted data or storage blocked
  }
}

export function saveEvents(events: Event[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {
    // storage full or blocked: ignore, the app still works in memory
  }
}
