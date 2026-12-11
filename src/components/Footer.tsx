import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { name: "Traduction assermentée", href: "/traduction-assermentee" },
    { name: "Traduction certifiée", href: "/traduction-certifiee" },
    { name: "Documents officiels", href: "/traduction-documents-officiels" },
    { name: "Pour les particuliers", href: "/traduction-particuliers" },
    { name: "Pour l'immigration", href: "/traduction-immigration" },
    { name: "Pour les avocats et notaires", href: "/traduction-juridique-cabinets" },
    { name: "Pour les entreprises", href: "/traduction-entreprise" },
    { name: "Apostille", href: "/apostille" },
    { name: "Toutes les langues", href: "/langues" },
  ],
  agence: [
    { name: "Prix sur devis", href: "/tarifs" },
    { name: "Questions fréquentes", href: "/faq" },
    { name: "Guides", href: "/blog" },
    { name: "Contact", href: "/contact" },
    { name: "Devis gratuit", href: "/devis" },
  ],
};

export function Footer() {
  return (
    <footer className="on-dark bg-night text-[#c3cde0]">
      <div className="wrap py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-9 w-11 items-center justify-center rounded bg-white">
                <span className="font-heading text-[15px] font-medium text-ink">ATJ</span>
              </div>
              <p className="font-heading text-[17px] leading-5 font-medium text-white">
                Agence de traduction juridique
              </p>
            </div>
            <p className="max-w-[280px] text-[15px] leading-6">
              Cabinet spécialiste de la traduction juridique assermentée et certifiée à Paris. Des
              traducteurs experts au service de vos documents officiels.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="mb-4 font-heading text-lg text-white">Nos services</p>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] leading-6 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Agence */}
          <div>
            <p className="mb-4 font-heading text-lg text-white">L&apos;agence</p>
            <ul className="space-y-3">
              {footerLinks.agence.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] leading-6 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-4 font-heading text-lg text-white">Contact</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0" />
                <a
                  href="mailto:contact@agence-traduction-juridique.fr"
                  className="text-[15px] leading-6 transition-colors hover:text-white"
                >
                  contact@agence-traduction-juridique.fr
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0" />
                <a
                  href="tel:+33675671260"
                  className="text-[15px] leading-6 transition-colors hover:text-white"
                >
                  06 75 67 12 60
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0" />
                <span className="text-[15px] leading-6">Paris, France</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Partner + credits */}
        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-8 text-sm leading-6 lg:flex-row lg:justify-between lg:gap-8">
          <p>
            Besoin de traduction technique ?{" "}
            <a
              href="https://www.traduction-technique.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              Consultez notre partenaire
            </a>
          </p>
          <p>
            Découvrez le{" "}
            <a
              href="https://c-traduction.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              média spécialisé sur la traduction
            </a>
          </p>
          <p>
            Site traduit par{" "}
            <a
              href="https://willypaul.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              willypaul.fr
            </a>{" "}
            · conçu par{" "}
            <a
              href="https://www.timevo.io/fr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              Timevo
            </a>
          </p>
        </div>

        {/* Bottom */}
        <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:justify-between">
          <p className="text-sm leading-6">
            &copy; {new Date().getFullYear()} ATJ - Agence de Traduction Juridique. Tous droits
            réservés.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/mentions-legales"
              className=" hover:text-[15px] leading-6 transition-colors"
            >
              Mentions légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className=" hover:text-[15px] leading-6 transition-colors"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
