// app/events/[id]/not-found.tsx
// Rendered automatically when the page calls notFound()
import Link from "next/link";

export default function EventNotFound() {
  return (
    <main className="mx-auto max-w-xl p-6 text-center">
      <h1 className="text-2xl font-bold">Event not found 😕</h1>
      <p className="mt-2 text-gray-500">
        This event doesn&apos;t exist or was removed.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-sky-500 hover:underline"
      >
        ← Back to Events
      </Link>
    </main>
  );
}
