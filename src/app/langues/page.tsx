import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traduction juridique et assermentée en 30+ langues",
  description:
    "Traduction juridique assermentée en plus de 30 langues : anglais, espagnol, allemand, arabe, chinois, russe, portugais, italien et bien plus. Traducteurs inscrits à la Cour d'appel. Devis gratuit.",
  alternates: { canonical: "https://www.agence-traduction-juridique.fr/langues" },
};

const languesPrincipales = [
  {
    name: "Anglais",
    volume: "Très demandé",
    documents: ["Contrats internationaux", "Jugements étrangers", "Actes d'état civil"],
    delai: "24–48h possible",
  },
  {
    name: "Espagnol",
    volume: "Très demandé",
    documents: ["Actes notariés", "Documents d'immigration", "Diplômes"],
    delai: "24–48h possible",
  },
  {
    name: "Allemand",
    volume: "Très demandé",
    documents: ["Contrats commerciaux", "Documents judiciaires", "Brevets"],
    delai: "24–48h possible",
  },
  {
    name: "Arabe",
    volume: "Très demandé",
    documents: ["Actes d'état civil", "Jugements de divorce", "Permis de conduire"],
    delai: "48–72h",
  },
  {
    name: "Turc",
    volume: "Très demandé",
    documents: ["Documents d'immigration", "Actes d'état civil", "Diplômes"],
    delai: "48–72h",
  },
  {
    name: "Italien",
    volume: "Demandé",
    documents: ["Actes notariés", "Documents successoraux", "Contrats"],
    delai: "24–48h possible",
  },
  {
    name: "Portugais",
    volume: "Demandé",
    documents: ["Actes d'état civil", "Documents d'immigration", "Contrats"],
    delai: "48–72h",
  },
  {
    name: "Chinois",
    volume: "Demandé",
    documents: ["Contrats commerciaux", "Documents d'affaires", "Diplômes"],
    delai: "3–5 jours",
  },
  {
    name: "Russe",
    volume: "Demandé",
    documents: ["Documents judiciaires", "Actes d'état civil", "Contrats"],
    delai: "48–72h",
  },
  {
    name: "Japonais",
    volume: "Demandé",
    documents: ["Brevets", "Contrats commerciaux", "Documents officiels"],
    delai: "3–5 jours",
  },
  {
    name: "Néerlandais",
    volume: "Disponible",
    documents: ["Contrats", "Documents judiciaires", "Actes d'état civil"],
    delai: "3–5 jours",
  },
  {
    name: "Polonais",
    volume: "Disponible",
    documents: ["Actes d'état civil", "Documents d'immigration", "Jugements"],
    delai: "3–5 jours",
  },
];

const autresLangues = [
  "Roumain",
  "Coréen",
  "Hébreu",
  "Grec",
  "Bulgare",
  "Croate",
  "Serbe",
  "Tchèque",
  "Slovaque",
  "Hongrois",
  "Danois",
  "Suédois",
  "Norvégien",
  "Finnois",
  "Ukrainien",
  "Géorgien",
  "Persan",
  "Hindi",
  "Thaï",
  "Vietnamien",
  "Indonésien",
  "Malais",
  "Bengali",
  "Ourdou",
  "Tamoul",
];

const documentsTypes = [
  {
    categorie: "État civil",
    items: [
      "Acte de naissance",
      "Acte de mariage",
      "Acte de décès",
      "Acte de divorce",
      "Livret de famille",
    ],
  },
  {
    categorie: "Immigration",
    items: ["Casier judiciaire", "Titre de séjour", "Passeport", "Visa", "Documents OFPRA"],
  },
  {
    categorie: "Académique",
    items: [
      "Diplômes",
      "Relevés de notes",
      "Attestations de scolarité",
      "Lettres de recommandation",
    ],
  },
  {
    categorie: "Juridique & notarial",
    items: ["Contrats", "Actes notariés", "Jugements", "Procurations", "Testaments"],
  },
  {
    categorie: "Commercial",
    items: ["Statuts de société", "Kbis", "Rapports annuels", "Brevets", "Marques"],
  },
  {
    categorie: "Permis & licences",
    items: ["Permis de conduire", "Licences professionnelles", "Autorisations administratives"],
  },
];

export default function LanguesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Traduction juridique assermentée multilingue",
            provider: {
              "@type": "ProfessionalService",
              name: "ATJ - Agence de Traduction Juridique",
            },
            description:
              "Traduction juridique assermentée en plus de 30 langues. Traducteurs inscrits à la Cour d'appel.",
            areaServed: "FR",
            serviceType: "Traduction juridique multilingue",
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/hero-dossier.webp"
        note={<>30+ langues disponibles</>}
        title={<>Traduction juridique en toutes langues</>}
        lead={
          <>
            Nos traducteurs assermentés couvrent plus de 30 langues pour vos documents juridiques et
            officiels. Toutes les combinaisons français ↔ langue étrangère sont disponibles, avec
            des délais adaptés à l&apos;urgence de vos démarches.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis gratuit
        </Link>
      </PageHero>

      {/* Reassurance */}
      <div className="border-b border-line bg-sheet">
        <div className="wrap grid gap-x-8 gap-y-4 py-6 sm:grid-cols-3">
          {[
            { label: "Traducteurs assermentés", sub: "Inscrits à la Cour d'appel" },
            { label: "Service express disponible", sub: "Livraison sous 24h si besoin" },
            {
              label: "Accepté par toutes les administrations",
              sub: "Préfectures, consulats, notaires",
            },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-medium">{item.label}</p>
              <p className="small">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Langues principales */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Langues principales</h2>
            <p className="txt">
              Les combinaisons linguistiques les plus demandées, avec nos meilleurs délais de
              livraison.
            </p>
          </div>
          <div className="items">
            {languesPrincipales.map((langue) => (
              <div key={langue.name} className="item">
                <h3 className="h3">Français ↔ {langue.name}</h3>
                <p className="small">
                  {langue.volume}, délai {langue.delai}
                </p>
                <ul className="space-y-2">
                  {langue.documents.map((doc) => (
                    <li key={doc} className="check">
                      <Check aria-hidden />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents par type */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Tous types de documents</h2>
            <p className="txt">
              Quelle que soit la langue, nous traduisons l&apos;ensemble des documents juridiques et
              administratifs dont vous avez besoin.
            </p>
          </div>
          <div className="items">
            {documentsTypes.map((cat) => (
              <div key={cat.categorie} className="item">
                <h3 className="h3">{cat.categorie}</h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="check">
                      <Check aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Autres langues */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Autres langues disponibles</h2>
            <p className="txt">
              Notre réseau de traducteurs assermentés couvre également ces langues sur demande.
            </p>
          </div>
          <ul className="checks grid-cols-2 gap-x-6! lg:grid-cols-3!">
            {autresLangues.map((langue) => (
              <li key={langue} className="check text-ink!">
                {langue}
              </li>
            ))}
          </ul>
          <div className="panel">
            <p className="h3 font-heading">Votre langue n&apos;est pas listée ?</p>
            <p className="txt mt-2 mb-5">
              Contactez-nous : nous cherchons un traducteur assermenté pour votre combinaison
              linguistique.
            </p>
            <Link href="/contact" className="btn btn-line">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Prêt à démarrer votre traduction ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Envoyez-nous votre document, recevez un devis gratuit sous 2h et votre traduction
              assermentée dans les meilleurs délais.
            </p>
            <div className="actions">
              <Link href="/devis" className="btn">
                Demander un devis gratuit
              </Link>
              <Link href="/tarifs" className="btn btn-line">
                Comprendre le prix
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
