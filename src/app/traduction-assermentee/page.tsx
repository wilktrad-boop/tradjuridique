import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traduction assermentée de documents officiels",
  description:
    "Service de traduction assermentée par des traducteurs inscrits auprès de la Cour d'appel. Traduction à valeur légale pour vos démarches administratives et judiciaires. Devis gratuit.",
  alternates: { canonical: "https://www.agence-traduction-juridique.fr/traduction-assermentee" },
};

const features = [
  {
    title: "Valeur légale",
    description:
      "Nos traductions assermentées ont une valeur légale officielle, acceptées par toutes les administrations, tribunaux et organismes officiels en France et à l'étranger.",
  },
  {
    title: "Traducteurs assermentés",
    description:
      "Chaque traduction est réalisée par un traducteur assermenté inscrit sur la liste des experts de la Cour d'appel, garantissant une qualité et une conformité juridique irréprochables.",
  },
  {
    title: "Cachet et signature",
    description:
      "Toutes nos traductions assermentées portent le cachet officiel, la signature et le numéro d'inscription du traducteur, conformes aux exigences légales.",
  },
  {
    title: "Délais rapides",
    description:
      "Un service rapide avec la possibilité de livraison express sous 24h pour les urgences, sans compromis sur la qualité.",
  },
  {
    title: "30+ langues",
    description:
      "Nos traducteurs assermentés couvrent plus de 30 langues pour toutes les combinaisons linguistiques.",
  },
  {
    title: "Confidentialité",
    description:
      "Vos documents sont traités dans la plus stricte confidentialité, conformément au secret professionnel qui lie nos traducteurs assermentés.",
  },
];

const documents = [
  "Actes d'état civil (naissance, mariage, décès)",
  "Casiers judiciaires",
  "Diplômes et relevés de notes",
  "Permis de conduire",
  "Jugements et décisions de justice",
  "Contrats et avenants",
  "Actes notariés",
  "Statuts de société et documents corporatifs",
  "Brevets et marques",
  "Procurations et mandats",
  "Testaments et successions",
  "Documents d'immigration",
];

const steps = [
  {
    step: "01",
    title: "Envoyez vos documents",
    description:
      "Transmettez-nous vos documents à traduire par email ou via notre formulaire de devis en ligne.",
  },
  {
    step: "02",
    title: "Devis gratuit",
    description:
      "Recevez un devis détaillé, gratuit et sans engagement, avec un délai de livraison précis.",
  },
  {
    step: "03",
    title: "Traduction assermentée",
    description:
      "Un traducteur assermenté spécialiste de votre domaine réalise la traduction de vos documents.",
  },
  {
    step: "04",
    title: "Livraison",
    description:
      "Recevez votre traduction assermentée certifiée conforme, par voie numérique et/ou postale.",
  },
];

export default function TraductionAssermenteePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Traduction Assermentée",
            provider: {
              "@type": "ProfessionalService",
              name: "ATJ - Agence de Traduction Juridique",
            },
            description:
              "Service de traduction assermentée par des traducteurs inscrits auprès de la Cour d'appel. Valeur légale pour toutes démarches.",
            areaServed: "FR",
            serviceType: "Traduction assermentée",
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/hero-dossier.webp"
        note={<>Valeur légale officielle</>}
        title={<>Traduction assermentée par des experts judiciaires</>}
        lead={
          <>
            Nos traducteurs assermentés, inscrits auprès de la Cour d&apos;appel, réalisent vos
            traductions officielles avec la valeur légale requise pour toutes vos démarches
            administratives et judiciaires.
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
          <strong className="font-semibold text-ink">
            Qu&apos;est-ce qu&apos;une traduction assermentée ?
          </strong>{" "}
          C&apos;est une traduction réalisée par un traducteur inscrit sur la liste officielle des
          experts judiciaires de la Cour d&apos;appel, portant son cachet et sa signature, lui
          conférant une valeur légale.
        </p>
      </div>

      {/* Features */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Nos garanties pour votre traduction assermentée</h2>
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

      {/* Process */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Comment obtenir votre traduction assermentée</h2>
            <p className="txt">Un processus simple et rapide en 4 étapes.</p>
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

      {/* Documents */}
      <section className="band">
        <div className="wrap">
          <div className="split">
            <div className="sec-head">
              <h2 className="h2">Documents acceptés pour la traduction assermentée</h2>
              <p className="txt">
                Nous assurons la traduction assermentée de tous types de documents officiels et
                juridiques, quelle que soit la langue source ou cible.
              </p>
              <Link href="/traduction-documents-officiels" className="link">
                En savoir plus sur nos types de documents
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

      {/* FAQ */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Questions fréquentes sur la traduction assermentée</h2>
          </div>
          <div className="faq">
            {[
              {
                q: "Quelle est la différence entre traduction assermentée et traduction certifiée ?",
                a: "La traduction assermentée est réalisée par un traducteur inscrit auprès d'une Cour d'appel et a une valeur légale officielle. La traduction certifiée conforme atteste de la fidélité de la traduction à l'original, mais n'a pas forcément de valeur juridique.",
              },
              {
                q: "Quel est le délai pour une traduction assermentée ?",
                a: "Le délai standard est de 2 à 5 jours ouvrables selon le volume et la complexité du document. Nous proposons également un service express sous 24h pour les urgences.",
              },
              {
                q: "Ma traduction assermentée sera-t-elle acceptée à l'étranger ?",
                a: "Nos traductions assermentées sont généralement reconnues en France et dans de nombreux pays. Pour certains pays signataires de la Convention de La Haye, une apostille peut être nécessaire en complément. Nous vous accompagnons dans ces démarches.",
                link: { href: "/apostille", label: "En savoir plus sur l'apostille →" },
              },
              {
                q: "Combien coûte une traduction assermentée ?",
                a: "Le prix est établi sur devis : il dépend de la langue, du volume, de la complexité du document et du délai. Envoyez-nous votre document pour recevoir un devis gratuit et un prix ferme.",
              },
            ].map((faq) => (
              <details key={faq.q}>
                <summary className="h3">{faq.q}</summary>
                <p className="txt">{faq.a}</p>
                {"link" in faq && faq.link && (
                  <Link href={faq.link.href} className="link">
                    {faq.link.label}
                  </Link>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Nos guides sur la traduction assermentée</h2>
            <p className="txt">Tout ce que vous devez savoir avant de commander.</p>
          </div>
          <div className="items">
            {[
              {
                href: "/blog/difference-traduction-assermentee-certifiee",
                title: "Assermentée ou certifiée : quelle différence ?",
                desc: "Comprendre les deux types de traduction pour choisir le bon service.",
              },
              {
                href: "/blog/prix-traduction-assermentee",
                title: "Prix d'une traduction assermentée",
                desc: "Ce qui fait varier le devis selon le document, la langue et le délai.",
              },
              {
                href: "/blog/traducteur-assermente-cour-appel-liste",
                title: "Comment trouver un traducteur assermenté ?",
                desc: "Listes officielles, vérifications et critères de choix.",
              },
              {
                href: "/traducteur-assermente-paris",
                title: "Traducteur assermenté à Paris",
                desc: "Service local en Île-de-France, délais express, accepté par toutes les préfectures.",
              },
              {
                href: "/traduction-immigration",
                title: "Traduction pour l'immigration",
                desc: "Visa, titre de séjour, OFPRA, naturalisation : tous vos documents d'immigration.",
              },
              {
                href: "/apostille",
                title: "Apostille et traduction assermentée",
                desc: "Quand faut-il une apostille ? Comment la combiner avec votre traduction.",
              },
            ].map((guide) => (
              <Link key={guide.href} href={guide.href} className="item">
                <h3 className="h3">{guide.title}</h3>
                <p className="txt">{guide.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Besoin d&apos;une traduction assermentée ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Obtenez votre devis gratuit en quelques minutes et recevez votre traduction
              assermentée dans les meilleurs délais.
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
