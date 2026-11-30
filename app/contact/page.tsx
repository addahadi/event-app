// app/contact/page.tsx  ->  URL: /contact

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold">Contact</h1>
      <p className="mt-4 text-gray-500">
        Have a question or an idea for an event? Reach out to us!
      </p>

      <ul className="mt-6 space-y-2">
        <li className="rounded-lg border p-3">📧 cse.club@example.com</li>
        <li className="rounded-lg border p-3">📍 Faculty of Computer Science</li>
        <li className="rounded-lg border p-3">💬 Join our Discord / Slack channel</li>
      </ul>
    </main>
  );
}
