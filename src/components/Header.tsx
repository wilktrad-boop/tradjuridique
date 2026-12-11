"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const services = [
  { name: "Traduction assermentée", href: "/traduction-assermentee" },
  { name: "Traduction certifiée", href: "/traduction-certifiee" },
  { name: "Documents officiels", href: "/traduction-documents-officiels" },
  { name: "Apostille", href: "/apostille" },
  { name: "Particuliers", href: "/traduction-particuliers" },
  { name: "Immigration", href: "/traduction-immigration" },
  { name: "Avocats et notaires", href: "/traduction-juridique-cabinets" },
  { name: "Entreprises", href: "/traduction-entreprise" },
  { name: "Paris et Île-de-France", href: "/traducteur-assermente-paris" },
  { name: "Lyon et Auvergne-Rhône-Alpes", href: "/traducteur-assermente-lyon" },
  { name: "Montpellier et Occitanie", href: "/traducteur-assermente-montpellier" },
];

const navigation = [
  { name: "Langues", href: "/langues" },
  { name: "Prix sur devis", href: "/tarifs" },
  { name: "Guides", href: "/blog" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

const navItem =
  "rounded-md px-3 py-2 text-[15px] leading-6 text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeAll = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-paper"
      onKeyDown={(e) => {
        if (e.key === "Escape") closeAll();
      }}
    >
      <nav aria-label="Navigation principale" className="wrap">
        <div className="flex h-[72px] items-center gap-4 xl:gap-8">
          <Link href="/" onClick={closeAll} className="flex items-center gap-3">
            <span className="flex h-9 w-11 items-center justify-center rounded bg-ink font-heading text-[15px] font-medium text-white">
              ATJ
            </span>
            <span className="font-heading text-base leading-5 font-medium whitespace-nowrap sm:text-[17px] lg:hidden xl:inline">
              Agence de traduction juridique
            </span>
          </Link>

          {/* Ordinateur */}
          <div className="hidden items-center lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
              }}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen(true)}
                className={`flex items-center gap-1 ${navItem}`}
              >
                Services
                <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 w-[520px] pt-2">
                  <div className="grid grid-cols-2 gap-x-2 rounded-[10px] border border-line bg-sheet p-3 shadow-[0_8px_24px_rgb(20_33_61/0.08)]">
                    {services.map((item) => (
                      <Link key={item.href} href={item.href} onClick={closeAll} className={navItem}>
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className={navItem}>
                {item.name}
              </Link>
            ))}
          </div>

          <Link
            href="/devis"
            className="btn ml-auto hidden min-h-10! px-4! py-2! text-[15px]! lg:inline-flex"
          >
            Demander un devis
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="-mr-2 ml-auto flex h-11 w-11 items-center justify-center rounded-md text-ink lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" strokeWidth={1.5} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Mobile */}
        {mobileOpen && (
          <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line pt-4 pb-6 lg:hidden">
            <Link href="/devis" onClick={closeAll} className="btn mb-4 w-full">
              Demander un devis
            </Link>
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className="block border-b border-line py-3 text-[17px] leading-6"
              >
                {item.name}
              </Link>
            ))}
            <p className="note mt-6 mb-1">Services</p>
            {services.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className="block py-2.5 text-base leading-6 text-ink-2"
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
