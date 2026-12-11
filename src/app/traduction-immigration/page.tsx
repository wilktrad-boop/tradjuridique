import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traduction pour l'immigration : visa, séjour, OFPRA",
  description:
    "Traduction assermentée pour l'immigration : visa, titre de séjour, naturalisation, OFPRA, préfecture. Traducteurs experts, délais rapides. Devis gratuit.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/traduction-immigration",
  },
};

const features = [
  {
    title: "Traductions reconnues",
    description:
      "Nos traductions assermentées sont acceptées par toutes les préfectures françaises, l'OFPRA, les consulats et les ambassades.",
  },
  {
    title: "Traducteurs assermentés",
    description:
      "Chaque traduction est réalisée par un traducteur inscrit auprès de la Cour d'appel, ce qui lui confère une valeur légale officielle.",
  },
  {
    title: "Délais adaptés à l'urgence",
    description:
      "Nous savons que les délais administratifs peuvent être serrés. Service express 48h et urgent 24h disponibles.",
  },
  {
    title: "Toutes les langues",
    description:
      "Plus de 30 langues couvertes : arabe, anglais, russe, espagnol, turc, chinois, dari, pashto, et bien d'autres.",
  },
  {
    title: "Expertise immigration",
    description:
      "Nos traducteurs connaissent parfaitement les exigences spécifiques de chaque démarche : OFPRA, préfecture, naturalisation.",
  },
  {
    title: "Confidentialité garantie",
    description:
      "Vos documents personnels sont traités dans la plus stricte confidentialité, conformément au secret professionnel.",
  },
];

const documents = [
  "Actes de naissance et de mariage",
  "Actes de décès et livrets de famille",
  "Passeports et documents d'identité",
  "Casiers judiciaires",
  "Diplômes et relevés de notes",
  "Permis de conduire étrangers",
  "Titres de séjour étrangers",
  "Actes notariés et jugements",
  "Documents de l'état civil consulaire",
  "Certificats de coutume",
  "Attestations diverses",
  "Jugements de divorce",
];

const useCases = [
  {
    title: "Demande de visa",
    description:
      "Les ambassades et consulats exigent des traductions certifiées ou assermentées de vos documents d'état civil pour les demandes de visa long séjour.",
  },
  {
    title: "Titre de séjour et renouvellement",
    description:
      "La préfecture requiert des traductions assermentées des documents étrangers pour l'instruction de votre dossier de titre de séjour.",
  },
  {
    title: "Demande d'asile (OFPRA)",
    description:
      "L'OFPRA exige des traductions assermentées (officielles) de tous les documents en langue étrangère présentés à l'appui d'une demande de protection.",
  },
  {
    title: "Naturalisation et citoyenneté",
    description:
      "Pour une demande de naturalisation, les actes d'état civil étrangers doivent être traduits par un traducteur assermenté et acceptés par le ministère.",
  },
];

const steps = [
  {
    step: "01",
    title: "Envoyez vos documents",
    description:
      "Transmettez une copie numérique (scan ou photo) de vos documents par email ou via notre formulaire en ligne.",
  },
  {
    step: "02",
    title: "Devis sous 2h",
    description:
      "Recevez un devis gratuit et sans engagement avec le prix exact et le délai de livraison.",
  },
  {
    step: "03",
    title: "Traduction assermentée",
    description:
      "Un traducteur assermenté spécialiste de l'immigration traduit votre document avec cachet officiel.",
  },
  {
    step: "04",
    title: "Livraison rapide",
    description:
      "Recevez votre traduction certifiée par voie numérique et/ou postale selon les besoins de votre démarche.",
  },
];

export default function TraductionImmigrationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Traduction pour l'immigration",
            provider: {
              "@type": "ProfessionalService",
              name: "ATJ - Agence de Traduction Juridique",
            },
            description:
              "Traduction assermentée pour visa, titre de séjour, naturalisation, OFPRA et démarches administratives liées à l'immigration.",
            areaServed: "FR",
            serviceType: "Traduction assermentée immigration",
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/hero-dossier.webp"
        note={<>Immigration & séjour</>}
        title={<>Traduction assermentée pour vos démarches d&apos;immigration</>}
        lead={
          <>
            Visa, titre de séjour, naturalisation, OFPRA, préfecture… Nos traducteurs assermentés
            prennent en charge tous vos documents pour que vos dossiers soient acceptés du premier
            coup.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis gratuit
        </Link>
      </PageHero>

      {/* Info banner */}
      <div className="wrap pt-12 lg:pt-16">
        <p className="aside max-w-[820px]">
          <strong className="font-semibold text-ink">Traduction assermentée obligatoire.</strong>{" "}La
          préfecture, l&apos;OFPRA et les consulats exigent des traductions réalisées par un
          traducteur inscrit auprès de la Cour d&apos;appel — et non une simple traduction libre.
        </p>
      </div>

      {/* Use cases */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Pour quelles démarches avez-vous besoin d&apos;une traduction ?</h2>
            <p className="txt">
              Toutes ces procédures exigent des traductions assermentées reconnues par les autorités
              françaises.
            </p>
          </div>
          <div className="items">
            {useCases.map((item) => (
              <div key={item.title} className="item">
                <h3 className="h3">{item.title}</h3>
                <p className="txt">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Pourquoi choisir ATJ pour votre dossier d&apos;immigration ?</h2>
          </div>
          <div className="items">
            {features.map((feature) => (
              <div key={feature.title} className="item">
                <h3 className="h3">{feature.title}</h3>
                <p className="txt">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="band">
        <div className="wrap">
          <div className="split">
            <div className="sec-head">
              <h2 className="h2">Documents pris en charge</h2>
              <p className="txt">
                Nous traduisons tous les documents nécessaires à vos démarches d&apos;immigration,
                quelle que soit la langue d&apos;origine.
              </p>
              <Link href="/traduction-documents-officiels" className="link">
                Voir tous les types de documents
              </Link>
            </div>
            <div className="checks">
              {documents.map((doc) => (
                <div key={doc} className="check text-ink!">
                  {doc}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Comment ça fonctionne ?</h2>
            <p className="txt">Un processus simple en 4 étapes.</p>
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div key={s.step} className="relative">
                <div className="step-n">{s.step}</div>
                <h3 className="h3">{s.title}</h3>
                <p className="txt">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Questions fréquentes</h2>
          </div>
          <div className="faq">
            {[
              {
                q: "L'OFPRA accepte-t-il les traductions numériques ?",
                a: "L'OFPRA accepte les traductions assermentées en version numérique (PDF signé) dans la plupart des cas. Selon la procédure, un envoi postal de l'original certifié peut être demandé. Nous vous guidons selon votre situation.",
              },
              {
                q: "Combien de temps faut-il pour une traduction d'acte de naissance ?",
                a: "Un acte de naissance standard est généralement traduit en 1 à 2 jours ouvrables. En service express, nous pouvons livrer sous 24 à 48h.",
              },
              {
                q: "Ma préfecture demande une traduction assermentée, est-ce bien ce que vous faites ?",
                a: "Oui. Toutes nos traductions sont réalisées par des traducteurs inscrits sur la liste officielle des experts judiciaires de la Cour d'appel. Elles portent le cachet, la signature et le numéro d'inscription du traducteur, et sont acceptées par toutes les préfectures françaises.",
              },
              {
                q: "Je parle couramment la langue, puis-je faire la traduction moi-même ?",
                a: "Non. Même si vous maîtrisez la langue, les administrations françaises exigent une traduction réalisée par un traducteur assermenté (expert judiciaire). Une traduction faite par vos soins ou par un particulier ne sera pas acceptée.",
              },
            ].map((faq) => (
              <details key={faq.q}>
                <summary className="h3">{faq.q}</summary>
                <p className="txt">{faq.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/faq" className="link">
              Voir toutes nos questions fréquentes
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">
              Besoin d&apos;une traduction pour votre dossier d&apos;immigration ?
            </h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Envoyez-nous vos documents et recevez un devis gratuit sous 2h. Nos traducteurs
              assermentés prennent en charge votre dossier avec rapidité et précision.
            </p>
            <Link href="/devis" className="btn">
              Demander un devis gratuit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
