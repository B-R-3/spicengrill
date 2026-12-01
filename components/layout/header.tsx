import Link from "next/link";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 mt-[80vh] mb-[calc(-80vh-72px)] h-[72px] w-full">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-center gap-12 px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-white">
          LOGO
        </Link>
        <nav className="flex items-center gap-8 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-white hover:text-zinc-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}