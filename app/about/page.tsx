// app/about/page.tsx  ->  URL: /about
// File-based routing: a folder inside app/ + a page.tsx file = a new route.
// No router config, no <Route> components. That's it!

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold">About CSE</h1>
      <p className="mt-4 text-gray-500">
        CSE is a student club where we learn, build and share. We organize
        workshops, hackathons and career events for everyone interested in
        computer science.
      </p>

      <h2 className="mt-8 text-lg font-semibold">What we do</h2>
      <ul className="mt-2 list-inside list-disc space-y-1 text-gray-500">
        <li>Hands-on workshops (web, mobile, AI...)</li>
        <li>Hackathons and coding challenges</li>
        <li>Career days with companies</li>
      </ul>
    </main>
  );
}
