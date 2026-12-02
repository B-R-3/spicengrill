
import Link from "next/link";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Notre menu", href: "/menu" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  "Mentions légales",
  "Politique de confidentialité",
  "Cookies",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">

      {/* DÉTAIL GRAPHIQUE */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-white/50 to-transparent" />

      <div className="mx-auto max-w-[1500px] px-6 pb-8 pt-20 sm:px-12 lg:px-20">

        {/* PARTIE PRINCIPALE */}
        <div className="grid gap-14 border-b border-white/15 pb-16 md:grid-cols-3">

          {/* LOGO ET PRÉSENTATION */}
          <div className="flex flex-col items-start">

            {/* ESPACE LOGO */}
            <Link href="/" className="mb-6 inline-block">
              {/* Remplace ce bloc par ton logo */}
              <div className="flex h-16 w-40 items-center justify-start border-white/30 px-4">
                <span className="text-xs font-bold uppercase tracking-[4px] text-white/40">
                  <img src="LOGO.png" alt="" />
                </span>
              </div>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-white/55">
              Une cuisine généreuse, des saveurs authentiques
              et une expérience qui ne ressemble à aucune autre.
            </p>

            <span className="mt-6 text-[10px] font-black uppercase tracking-[3px] text-white/40">
              Authenticité · Passion · Saveurs
            </span>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="mb-7 text-xs font-black uppercase tracking-[3px]">
              Navigation
            </h3>

            <ul className="space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-3 text-sm text-white/55 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-white transition-all duration-300 group-hover:w-5" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RÉSEAUX SOCIAUX */}
          <div>
            <h3 className="mb-7 text-xs font-black uppercase tracking-[3px]">
              Restons connectés
            </h3>

            <p className="mb-6 max-w-xs text-sm leading-7 text-white/55">
              Retrouvez notre univers et nos dernières créations
              sur les réseaux sociaux.
            </p>

            <div className="flex flex-wrap gap-3">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/50 px-5 py-3 text-[10px] font-black uppercase tracking-[2px] transition-all hover:bg-white hover:text-black"
              >
                Instagram ↗
              </a>

              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/50 px-5 py-3 text-[10px] font-black uppercase tracking-[2px] transition-all hover:bg-white hover:text-black"
              >
                TikTok ↗
              </a>

            </div>
          </div>

        </div>

        {/* BAS DU FOOTER */}
        <div className="flex flex-col gap-6 pt-8 md:flex-row md:items-center md:justify-between">

          {/* COPYRIGHT */}
          <p className="text-[10px] font-medium uppercase tracking-[2px] text-white/40">
          © 2026 SPICE N GRILL. Tous droits réservés.
          </p>

          {/* LIENS LÉGAUX VISUELS */}
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {legalLinks.map((label) => (
              <span
                key={label}
                className="cursor-default text-[10px] font-medium uppercase tracking-[1px] text-white/40 transition-colors hover:text-white"
              >
                {label}
              </span>
            ))}
          </div>

          {/* SIGNATURE */}
          <span className="text-[10px] font-black uppercase tracking-[3px] text-white/60">
            Made with passion.
          </span>

        </div>

      </div>
    </footer>
  );
}
