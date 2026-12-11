import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traduction certifiée conforme : usages et devis",
  description:
    "Service de traduction certifiée conforme à l'original. Traduction de documents officiels avec attestation de conformité pour administrations et organismes. Devis gratuit.",
  alternates: { canonical: "https://www.agence-traduction-juridique.fr/traduction-certifiee" },
};

export default function TraductionCertifieePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Traduction Certifiée Conforme",
            provider: {
              "@type": "ProfessionalService",
              name: "ATJ - Agence de Traduction Juridique",
            },
            description: "Service de traduction certifiée conforme à l'original.",
            areaServed: "FR",
            serviceType: "Traduction certifiée",
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/service-certifiee.webp"
        note={<>Certifiée conforme</>}
        title={<>Traduction certifiée conforme à l&apos;original</>}
        lead={
          <>
            Nos traductions certifiées attestent de la fidélité et de la conformité de la traduction
            par rapport au document original. Acceptées par les administrations et organismes
            officiels.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis gratuit
        </Link>
      </PageHero>

      {/* Content */}
      <section className="band">
        <div className="wrap">
          <div className="split">
            <div className="sec-head">
              <h2 className="h2">Qu&apos;est-ce qu&apos;une traduction certifiée ?</h2>
            </div>
            <div className="max-w-[700px] space-y-5 text-lg leading-[30px] text-ink-2">
              <p>
                Une traduction certifiée conforme est un document traduit accompagné d&apos;une
                attestation signée par le traducteur professionnel, garantissant que la traduction
                est fidèle et complète par rapport au document original.
              </p>
              <p>
                Cette certification est souvent exigée par les administrations, universités et
                organismes officiels pour les documents étrangers. Elle diffère de la traduction
                assermentée car elle n&apos;est pas nécessairement réalisée par un traducteur
                inscrit auprès d&apos;un tribunal.
              </p>
              <p>
                Chez ATJ, toutes nos traductions certifiées sont réalisées par des traducteurs
                professionnels spécialistes du droit, garantissant une qualité irréprochable.
              </p>
            </div>
            <div className="items">
              {[
                {
                  title: "Attestation de conformité",
                  desc: "Chaque traduction est accompagnée d'une attestation signée certifiant la conformité à l'original.",
                },
                {
                  title: "Traducteurs experts",
                  desc: "Des traducteurs spécialistes du domaine juridique, avec une maîtrise parfaite de la terminologie légale.",
                },
                {
                  title: "Délais compétitifs",
                  desc: "Livraison standard sous 3-5 jours, service express disponible sous 24-48h.",
                },
              ].map((item) => (
                <div key={item.title} className="item">
                  <h3 className="h3">{item.title}</h3>
                  <p className="txt">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Différences */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Traduction certifiée vs traduction assermentée</h2>
          </div>
          <div className="items">
            <div className="item">
              <h3 className="h3">Traduction certifiée</h3>
              <ul className="space-y-2">
                {[
                  "Attestation de conformité du traducteur",
                  "Acceptée par la plupart des organismes",
                  "Réalisée par un traducteur professionnel",
                  "Souvent moins coûteuse qu'une traduction assermentée",
                  "Idéale pour universités et entreprises",
                ].map((item) => (
                  <li key={item} className="check">
                    <Check aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="item">
              <h3 className="h3">Traduction assermentée</h3>
              <ul className="space-y-2">
                {[
                  "Valeur légale officielle",
                  "Traducteur inscrit auprès de la Cour d'appel",
                  "Cachet et numéro d'inscription",
                  "Obligatoire pour procédures judiciaires",
                  "Reconnue par les tribunaux",
                ].map((item) => (
                  <li key={item} className="check">
                    <Check aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/traduction-assermentee" className="link">
                En savoir plus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Guide */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <p className="note mb-2">Guide pratique</p>
            <h2 className="h2">Pas sûr de choisir entre certifiée et assermentée ?</h2>
          </div>
          <div>
            <p className="txt">
              Notre guide complet explique les différences, les cas d&apos;usage et vous aide à
              choisir le bon type de traduction selon votre démarche.
            </p>

            <Link href="/blog/difference-traduction-assermentee-certifiee" className="link mt-4">
              Lire le guide
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Besoin d&apos;une traduction certifiée conforme ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Obtenez un devis gratuit en quelques minutes. Notre équipe vous conseille sur le type
              de traduction adapté à vos besoins.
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
