// components/Navbar.tsx
// "use client" because usePathname() is a hook that runs in the browser.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Events" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname(); // e.g. "/about" or "/events/2"

  function isActive(href: string) {
    // "/" is active on the home page AND on event detail pages (/events/...)
    if (href === "/") return pathname === "/" || pathname.startsWith("/events");
    return pathname === href;
  }

  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-xl items-center gap-6 p-4">
        <span className="font-bold">CSE Events</span>
        {links.map((link) => (
          // <Link> instead of <a>: navigation happens without a full page reload
          <Link
            key={link.href}
            href={link.href}
            className={
              isActive(link.href)
                ? "font-semibold text-sky-500"
                : "text-gray-500 hover:text-sky-500"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
