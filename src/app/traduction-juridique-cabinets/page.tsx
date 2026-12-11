import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traduction juridique pour avocats et notaires",
  description:
    "Service de traduction juridique dédié aux cabinets d'avocats, notaires et entreprises. Traducteurs assermentés, confidentialité absolue, interlocuteur dédié. Devis gratuit.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/traduction-juridique-cabinets",
  },
};

const features = [
  {
    title: "Confidentialité absolue",
    description:
      "Tous nos traducteurs sont soumis au secret professionnel. Vos dossiers sensibles sont traités avec la même discrétion que vos obligations déontologiques l'exigent.",
  },
  {
    title: "Traducteurs assermentés experts",
    description:
      "Nos traducteurs juridiques sont inscrits auprès de la Cour d'appel et spécialisés par domaine : droit des sociétés, droit pénal, droit de la famille, propriété intellectuelle.",
  },
  {
    title: "Délais prioritaires",
    description:
      "Nous savons qu'en droit, les délais sont contraignants. Service express 48h et urgent 24h disponibles, avec engagement sur les délais de livraison.",
  },
  {
    title: "Suivi de dossier",
    description:
      "Un interlocuteur dédié pour chaque cabinet partenaire. Suivi en temps réel de vos traductions en cours, historique des dossiers disponible à la demande.",
  },
  {
    title: "Devis adapté aux volumes",
    description:
      "Conditions préférentielles pour les partenaires réguliers, établies sur devis. Facturation mensuelle consolidée disponible pour les cabinets avec besoins récurrents.",
  },
  {
    title: "Toutes les spécialités",
    description:
      "Droit des affaires, droit de la famille, droit pénal, successions internationales, procédures arbitrales, brevets et marques : nous couvrons tous les domaines.",
  },
];

const services = [
  {
    title: "Droit des sociétés et des affaires",
    items: [
      "Statuts et actes constitutifs",
      "Procès-verbaux d'assemblée",
      "Contrats commerciaux internationaux",
      "Kbis et registres du commerce",
      "Rapports annuels et bilans",
      "Lettres d'intention (LOI) et NDA",
    ],
  },
  {
    title: "Droit de la famille et successions",
    items: [
      "Jugements de divorce étrangers",
      "Actes d'état civil (naissance, mariage)",
      "Testaments et actes de succession",
      "Conventions matrimoniales",
      "Actes notariés étrangers",
      "Jugements d'adoption",
    ],
  },
  {
    title: "Droit pénal et procédures",
    items: [
      "Jugements et arrêts étrangers",
      "Commissions rogatoires internationales",
      "Casiers judiciaires",
      "Actes de procédure (assignations, mémoires)",
      "Décisions arbitrales",
      "Déclarations sous serment",
    ],
  },
  {
    title: "Propriété intellectuelle",
    items: [
      "Brevets nationaux et internationaux",
      "Marques et certificats d'enregistrement",
      "Contrats de licence et de cession",
      "Rapports d'expertise technique",
      "Décisions de l'EUIPO et de l'OMPI",
      "Agreements de transfert de technologie",
    ],
  },
];

export default function TraductionCabinetsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Traduction juridique pour cabinets d'avocats et notaires",
            provider: {
              "@type": "ProfessionalService",
              name: "ATJ - Agence de Traduction Juridique",
            },
            description:
              "Service de traduction assermentée dédié aux cabinets d'avocats, notaires et entreprises avec confidentialité absolue, délais prioritaires et devis sur mesure.",
            areaServed: "FR",
            serviceType: "Traduction juridique professionnelle",
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/contact-office.webp"
        note={<>Cabinets d&apos;avocats &amp; notaires</>}
        title={<>Traduction juridique pour les professionnels du droit</>}
        lead={
          <>
            Un service de traduction assermentée pensé pour les cabinets d&apos;avocats, les études
            notariales et les départements juridiques d&apos;entreprises. Confidentialité, délais
            maîtrisés et expertise sectorielle.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis
        </Link>
        <Link href="/contact" className="btn btn-line">
          Parler à un expert
        </Link>
      </PageHero>

      {/* Features */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Ce que nous apportons aux professionnels du droit</h2>
            <p className="txt">
              Notre service est conçu pour répondre aux exigences spécifiques des métiers du droit :
              rigueur terminologique, délais stricts et confidentialité sans compromis.
            </p>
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

      {/* Services by domain */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Documents traduits par domaine</h2>
            <p className="txt">
              Nos traducteurs sont spécialisés par branche du droit pour garantir une précision
              terminologique irréprochable.
            </p>
          </div>
          <div className="items">
            {services.map((service) => (
              <div key={service.title} className="item">
                <h3 className="h3">{service.title}</h3>
                <ul className="space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="check">
                      <Check aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/traduction-documents-officiels" className="link">
              Voir la liste complète des documents
            </Link>
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Un devis adapté aux professionnels</h2>
            <p className="txt">
              Choisissez votre délai : le prix est établi sur devis gratuit, selon les langues et le
              volume.
            </p>
          </div>
          <div className="grid gap-x-10 md:grid-cols-3">
            {[
              {
                label: "Standard",
                delay: "2–5 jours",
                items: ["Traduction assermentée", "Cachet officiel", "Livraison numérique"],
              },
              {
                label: "Express",
                delay: "48h",
                items: [
                  "Traduction assermentée",
                  "Cachet officiel",
                  "Livraison numérique prioritaire",
                ],
              },
              {
                label: "Urgent",
                delay: "24h",
                items: ["Traduction assermentée", "Cachet officiel", "Livraison numérique urgente"],
              },
            ].map((plan) => (
              <div key={plan.label} className="item">
                <h3 className="h3">{plan.label}</h3>
                <p className="small mb-4">Délai : {plan.delay}</p>
                <ul className="space-y-2">
                  {plan.items.map((item) => (
                    <li key={item} className="check">
                      <Check aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div>
            <Link href="/devis" className="btn">
              Demander un devis
            </Link>
            <p className="txt mt-5">
              Conditions préférentielles pour les partenaires avec besoins récurrents.{" "}
              <Link href="/contact" className="link">
                Contactez-nous pour un devis volume.
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Ce que nos partenaires professionnels apprécient</h2>
          </div>
          <div className="items">
            {[
              {
                quote:
                  "ATJ est devenu notre partenaire de confiance pour toutes nos traductions de dossiers de successions internationales. La rigueur terminologique et la discrétion sont au rendez-vous.",
                author: "Cabinet notarial, Paris 8e",
              },
              {
                quote:
                  "Nous apprécions particulièrement la réactivité et le respect des délais. En contentieux international, chaque heure compte, et ATJ ne nous a jamais déçus.",
                author: "Cabinet d'avocats, Paris",
              },
              {
                quote:
                  "La qualité des traductions en droit des sociétés est irréprochable. Les traducteurs maîtrisent parfaitement la terminologie spécifique à nos opérations.",
                author: "Direction juridique, groupe industriel",
              },
              {
                quote:
                  "La facturation mensuelle consolidée simplifie notre comptabilité. Un vrai service B2B, pas une prestation grand public.",
                author: "Office notarial, Lyon",
              },
            ].map((testimonial) => (
              <figure key={testimonial.author} className="item">
                <blockquote className="font-heading text-lg leading-[30px]">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="small mt-3">{testimonial.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Devenez partenaire ATJ</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Transmettez-nous votre premier dossier et découvrez un service de traduction juridique
              à la hauteur des exigences de votre profession.
            </p>
            <div className="actions">
              <Link href="/devis" className="btn">
                Soumettre un dossier
              </Link>
              <Link href="/contact" className="btn btn-line">
                Parler à un expert
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
