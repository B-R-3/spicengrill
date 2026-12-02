
"use client";

import Link from "next/link";

const navItems = [
  { href: "/", label: "Accueil", number: "01" },
  { href: "/menu", label: "Menu", number: "02" },
  { href: "/contact", label: "Contact", number: "03" },
];

export default function Header() {
  return (
    <header
      className="
        sticky top-0 z-50
        mt-[65vh]
        mb-[calc(-65vh-72px)]
        h-[72px] w-full
        bg-transparent
      "
    >
      <div className="
        mx-auto flex h-full max-w-[1500px]
        items-center justify-end
        px-6 sm:px-12
      ">

        {/* NAVIGATION */}
        <nav className="flex items-center gap-3 sm:gap-5">

          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                group flex items-center justify-center
                border border-white
                bg-white p-[1px]
                [clip-path:polygon(8%_0,100%_0,92%_100%,0_100%)]
                transition-all duration-300 ease-out
                hover:-translate-y-1
                hover:bg-yellow-400
                hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.7)]
              "
            >
              <span
                className="
                  flex items-center gap-2
                  bg-white
                  px-4 py-3 sm:px-7
                  text-[9px] sm:text-xs
                  font-black uppercase tracking-[2px]
                  text-black
                  transition-colors duration-300
                  group-hover:bg-yellow-400
                "
              >
                <span className="
                  text-[9px] font-black
                  text-yellow-600
                  transition-colors duration-300
                  group-hover:text-black
                ">
                  {item.number}
                </span>

                {item.label}
              </span>
            </Link>
          ))}

        </nav>

      </div>
    </header>
  );
}
