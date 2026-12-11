import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traduction de documents officiels : actes, diplômes, Kbis",
  description:
    "Traduction assermentée de documents officiels : actes de naissance, permis de conduire, diplômes, Kbis, casier judiciaire, contrats. Traducteurs assermentés à Paris. Devis gratuit.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/traduction-documents-officiels",
  },
};

const categories = [
  {
    title: "État civil",
    docs: [
      "Acte de naissance",
      "Acte de mariage",
      "Acte de décès",
      "Livret de famille",
      "Certificat de célibat",
      "Jugement de divorce",
    ],
  },
  {
    title: "Identité & immigration",
    docs: [
      "Passeport",
      "Carte d'identité",
      "Permis de conduire",
      "Titre de séjour",
      "Visa",
      "Casier judiciaire",
    ],
  },
  {
    title: "Éducation",
    docs: [
      "Diplômes",
      "Relevés de notes",
      "Attestations de scolarité",
      "Lettres de recommandation",
      "Mémoires et thèses",
      "Certifications professionnelles",
    ],
  },
  {
    title: "Droit des affaires",
    docs: [
      "Statuts de société",
      "Contrats commerciaux",
      "Procès-verbaux d'AG",
      "Bilans comptables",
      "Kbis",
      "Conditions générales",
    ],
  },
  {
    title: "Droit privé",
    docs: [
      "Testaments",
      "Procurations",
      "Actes notariés",
      "Contrats de mariage",
      "Donations",
      "Successions",
    ],
  },
  {
    title: "Propriété intellectuelle",
    docs: [
      "Brevets",
      "Marques déposées",
      "Licences",
      "Accords de confidentialité",
      "Contrats de cession",
      "Dessins et modèles",
    ],
  },
];

export default function DocumentsOfficielsPage() {
  return (
    <>
      <PageHero
        image="/images/hero-dossier.webp"
        note={<>Tous types de documents</>}
        title={<>Traduction de documents officiels</>}
        lead={
          <>
            Nous assurons la traduction assermentée et certifiée de tous vos documents officiels et
            juridiques. Actes d&apos;état civil, diplômes, contrats, actes notariés &mdash; en plus
            de 30 langues.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis gratuit
        </Link>
      </PageHero>

      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Types de documents que nous traduisons</h2>
            <p className="txt">
              Notre équipe de traducteurs assermentés prend en charge tous les types de documents
              officiels et juridiques.
            </p>
          </div>
          <div className="items">
            {categories.map((category) => (
              <div key={category.title} className="item">
                <h3 className="h3">{category.title}</h3>
                <ul className="space-y-2">
                  {category.docs.map((doc) => (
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

      {/* Guides par document */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Nos guides par type de document</h2>
            <p className="txt">
              Retrouvez nos conseils pratiques pour chaque catégorie de document.
            </p>
          </div>
          <div className="items">
            {[
              {
                href: "/blog/traduction-acte-de-naissance",
                label: "État civil",
                title: "Traduction d'un acte de naissance",
                desc: "Procédure, version à fournir, délais et devis.",
              },
              {
                href: "/blog/traduction-assermentee-acte-de-mariage",
                label: "État civil",
                title: "Traduction d'un acte de mariage",
                desc: "Cas d'usage, copie intégrale, apostille : tout ce qu'il faut savoir.",
              },
              {
                href: "/blog/apostille-traduction-assermentee",
                label: "État civil",
                title: "Apostille et traduction assermentée",
                desc: "Quand faut-il une apostille ? Dans quel ordre obtenir les deux ?",
              },
              {
                href: "/blog/traduction-assermentee-permis-de-conduire",
                label: "Identité",
                title: "Traduction du permis de conduire",
                desc: "Échange de permis étranger en France : étapes et conseils.",
              },
              {
                href: "/blog/traduction-diplome-etranger",
                label: "Éducation",
                title: "Traduction d'un diplôme étranger",
                desc: "Équivalences, ENIC-NARIC, procédure et délais.",
              },
              {
                href: "/blog/traduction-assermentee-releve-de-notes",
                label: "Éducation",
                title: "Traduction d'un relevé de notes",
                desc: "Campus France, études à l'étranger, pièges à éviter.",
              },
            ].map((guide) => (
              <Link key={guide.href} href={guide.href} className="item">
                <span className="note">{guide.label}</span>
                <h3 className="h3">{guide.title}</h3>
                <p className="txt">{guide.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Par profil */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Services spécialisés par profil</h2>
          </div>
          <div className="items">
            {[
              {
                href: "/traduction-particuliers",
                label: "Particuliers",
                title: "Documents personnels",
                desc: "État civil, diplômes, permis, jugements : vos documents traduits pour toutes vos démarches.",
              },
              {
                href: "/traduction-immigration",
                label: "Immigration",
                title: "Démarches d'immigration",
                desc: "Visa, titre de séjour, OFPRA, naturalisation — traduction assermentée acceptée par toutes les préfectures.",
              },
              {
                href: "/traduction-juridique-cabinets",
                label: "Professionnels du droit",
                title: "Cabinets d'avocats & notaires",
                desc: "Confidentialité, délais prioritaires et interlocuteur dédié pour les professionnels du droit.",
              },
              {
                href: "/traduction-entreprise",
                label: "Entreprises",
                title: "Entreprises & organisations",
                desc: "Contrats internationaux, documents RH, conformité et propriété intellectuelle, sur devis.",
              },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="item">
                <span className="note">{item.label}</span>
                <h3 className="h3">{item.title}</h3>
                <p className="txt">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Votre document n&apos;est pas dans la liste ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Pas d&apos;inquiétude, nous traduisons tous types de documents juridiques et
              officiels. Contactez-nous avec votre document et nous vous proposerons un devis adapté
              dans les plus brefs délais.
            </p>
            <div className="actions">
              <Link href="/devis" className="btn">
                Demander un devis
              </Link>
              <Link href="/contact" className="btn btn-line">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
