
"use client";

import Link from "next/link";
import SpiceButton from "@/components/ui/SpiceButton";

const navItems = [
  { href: "/", label: "Accueil"},
  { href: "/menu", label: "Menu"},
  { href: "/contact", label: "Contact"},
];

export default function Header() {
  return (
    <header
      className="
        sticky top-10 z-50
        mt-[65vh]
        mb-[calc(-65vh-72px)]
        h-[72px] w-full
        bg-transparent
      "
    >
      <div
        className="
          mx-auto flex h-full max-w-[1700px]
          items-center justify-end
          px-6 sm:px-12
        "
      >
        {/* NAVIGATION */}
        <nav className="flex items-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="no-underline"
            >
              <SpiceButton
                variant="light"
                className="
                  min-h-[42px]
                  min-w-0
                  gap-2
                  px-5 py-2
                  !text-[10px] sm:!text-xs
                  tracking-[2px]
                "
              >
                  {item.label}
              </SpiceButton>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
