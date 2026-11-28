// app/solution/page.tsx  (solution: URL /solution)
// This is a Server Component: no "use client" here.
// It only renders the interactive Client Component.
import EventManagerSolution from "@/components/EventManager_solution";

export default function Page() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold">Events</h1>
      <p className="mb-6 text-gray-500">Search and add events</p>
      <EventManagerSolution />
    </main>
  );
}
