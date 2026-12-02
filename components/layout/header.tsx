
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
      <div className="mx-auto flex h-full max-w-[1500px] items-center justify-end px-6 sm:px-12">

        <nav className="flex items-center gap-3 sm:gap-5">

          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                group relative
                flex items-center justify-center
                border border-white
                bg-black/70
                px-5 py-3 sm:px-7 sm:py-3.5

                [clip-path:polygon(8%_0,100%_0,92%_100%,0_100%)]

                transition-all duration-300 ease-out

                hover:-translate-y-1
                hover:bg-white
                hover:text-black
                hover:shadow-[0_0_18px_rgba(255,255,255,0.25)]
              "
            >
              <span className="
                flex items-center gap-2
                whitespace-nowrap
                text-[10px] sm:text-xs
                font-black uppercase
                tracking-[2px]
                text-white
                transition-colors duration-300
                group-hover:text-black
              ">
                <span className="
                  text-[9px]
                  font-black
                  text-yellow-400
                  transition-colors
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
