"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Risk Test", href: "/risk" },
    // { name: "Health Assessment", href: "/assessment" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Awareness", href: "/awareness" },
    { name: "Wellness Contacts", href: "/wellness" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white shadow mb-6">
      <div className="container mx-auto flex justify-between items-center py-4 px-4">
        <Link
          href="/"
          className="text-3xl font-bold text-red-600 hover:text-red-700 transition-colors"
        >
          HeartCare
        </Link>

        <ul className="flex space-x-6 text-gray-700">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "relative px-3 py-2 rounded-md font-medium transition-colors duration-500 ease-in-out",
                  "text-gray-700 hover:text-white hover:bg-red-600",
                  pathname === link.href
                    ? "text-red-600 border-b-2 border-red-600 pb-1"
                    : ""
                )}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
