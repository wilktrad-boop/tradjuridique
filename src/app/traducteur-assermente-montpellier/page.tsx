import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traducteur assermenté à Montpellier (34)",
  description:
    "Traducteur assermenté à Montpellier inscrit près la Cour d'appel de Montpellier. Traduction officielle pour préfecture de l'Hérault, tribunal, OFPRA. Devis gratuit.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/traducteur-assermente-montpellier",
  },
};

const features = [
  {
    title: "Inscrits près la Cour d'appel de Montpellier",
    description:
      "Nos traducteurs montpelliérains figurent sur la liste officielle des experts judiciaires de la Cour d'appel de Montpellier, dont le ressort couvre l'Aude, l'Aveyron, l'Hérault et les Pyrénées-Orientales. Leurs traductions sont valables partout en France.",
  },
  {
    title: "Livraison express",
    description:
      "Réponse sous 2h, livraison numérique sous 24 à 48h. Service urgent disponible pour les dossiers pressés, particulièrement adaptés aux délais des démarches préfectorales.",
  },
  {
    title: "Traductions reconnues",
    description:
      "Acceptées par la préfecture de l'Hérault, le Tribunal judiciaire de Montpellier, les consulats locaux et toutes les administrations de la région Occitanie.",
  },
  {
    title: "Couverture Occitanie Est",
    description:
      "Montpellier et toute la région : Hérault, Gard, Pyrénées-Orientales, Lozère, Aveyron, et la côte méditerranéenne de Perpignan à Nîmes.",
  },
  {
    title: "30+ langues disponibles",
    description:
      "Arabe, espagnol, anglais, portugais, turc, berbère, roumain, chinois et bien d'autres — toutes les langues présentes dans la région montpelliéraine.",
  },
  {
    title: "Confidentialité garantie",
    description:
      "Vos documents personnels sont traités sous strict secret professionnel. Aucun document n'est partagé avec des tiers.",
  },
];

const administrations = [
  "Préfecture de l'Hérault (34)",
  "Préfecture du Gard (30)",
  "Préfecture des Pyrénées-Orientales (66)",
  "Préfecture de la Lozère (48)",
  "Tribunal judiciaire de Montpellier",
  "Cour d'appel de Montpellier",
  "Tribunal judiciaire de Nîmes",
  "Tribunal judiciaire de Perpignan",
  "OFPRA (correspondances régionales)",
  "Consulats à Montpellier",
  "Universités de Montpellier (UM, Paul-Valéry)",
  "Mairies de l'agglomération",
];

const zones = [
  "Montpellier Centre",
  "Montpellier Nord/Sud",
  "Castelnau-le-Lez",
  "Lattes",
  "Pérols",
  "Palavas-les-Flots",
  "Lunel",
  "Sète",
  "Béziers",
  "Nîmes",
  "Perpignan",
  "Narbonne",
  "Mèze",
  "Agde",
  "Millau",
];

export default function TraducteurMontpellierPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "ATJ - Agence de Traduction Juridique Montpellier",
            "@id": "https://www.agence-traduction-juridique.fr",
            url: "https://www.agence-traduction-juridique.fr",
            description:
              "Traducteurs assermentés à Montpellier inscrits près la Cour d'appel de Montpellier. Traduction officielle pour préfecture de l'Hérault, tribunal, OFPRA.",
            areaServed: [
              { "@type": "City", name: "Montpellier" },
              { "@type": "AdministrativeArea", name: "Occitanie" },
            ],
            serviceType: "Traduction assermentée",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Montpellier",
              addressRegion: "Occitanie",
              addressCountry: "FR",
            },
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/hero-bureau.webp"
        note={<>Montpellier &amp; Occitanie</>}
        title={<>Traducteur assermenté à Montpellier — inscrit près la Cour d&apos;appel</>}
        lead={
          <>
            Nos traducteurs assermentés montpelliérains réalisent vos traductions officielles pour
            toutes vos démarches en Occitanie : préfecture de l&apos;Hérault, tribunal, OFPRA,
            consulat. Devis gratuit, réponse sous 2h.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis gratuit
        </Link>
        <Link href="/contact" className="btn btn-line">
          Nous contacter
        </Link>
      </PageHero>

      {/* Trust strip */}
      <div className="border-b border-line bg-sheet">
        <ul className="wrap grid gap-x-8 gap-y-2 py-5 text-[15px] leading-6 text-ink-2 sm:grid-cols-2 lg:flex lg:justify-between">
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Inscrits Cour d&apos;appel de Montpellier
          </li>
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Acceptés préfecture de l&apos;Hérault
          </li>
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Devis gratuit sous 2h
          </li>
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Livraison sous 24–48h
          </li>
        </ul>
      </div>

      {/* Features */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Votre traducteur assermenté à Montpellier</h2>
            <p className="txt">
              Un service reconnu par toutes les administrations de la région Occitanie, avec la
              réactivité que vos démarches exigent.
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

      {/* Administrations */}
      <section className="band band-sheet">
        <div className="wrap">
          <div className="split">
            <div className="sec-head">
              <h2 className="h2">Administrations acceptant nos traductions</h2>
              <p className="txt">
                Nos traductions assermentées sont reconnues par l&apos;ensemble des administrations
                de la région Occitanie et des organismes officiels montpelliérains.
              </p>
              <Link href="/traduction-assermentee" className="link">
                En savoir plus sur la traduction assermentée
              </Link>
            </div>
            <div className="checks">
              {administrations.map((admin) => (
                <div key={admin} className="check text-ink!">
                  {admin}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Zones */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Zones desservies</h2>
            <p className="txt">
              Nous intervenons dans tout Montpellier et la région Occitanie. Livraison numérique
              partout, remise en main propre sur rendez-vous à Montpellier.
            </p>
          </div>
          <div className="checks">
            {zones.map((zone) => (
              <div key={zone} className="check text-ink!">
                {zone}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Questions fréquentes</h2>
          </div>
          <div className="faq">
            {[
              {
                q: "Comment trouver un traducteur assermenté à Montpellier ?",
                a: "Un traducteur assermenté à Montpellier doit être inscrit sur la liste des experts judiciaires de la Cour d'appel de Montpellier. Vous pouvez consulter cette liste sur le site de la Cour d'appel ou passer par ATJ, dont tous les traducteurs montpelliérains y figurent.",
              },
              {
                q: "La préfecture de l'Hérault accepte-t-elle vos traductions ?",
                a: "Oui. Nos traductions sont acceptées par la préfecture de l'Hérault (34) et toutes les préfectures de la région Occitanie, ainsi que par les sous-préfectures et mairies habilitées.",
              },
              {
                q: "Faut-il se déplacer pour obtenir une traduction assermentée à Montpellier ?",
                a: "Non. Envoyez-nous une copie numérique (scan ou photo) de votre document par email ou via notre formulaire. Vous recevez votre traduction assermentée en PDF signé et cacheté. La remise en main propre est possible sur rendez-vous pour les clients montpelliérains.",
              },
              {
                q: "Quel est le délai pour une traduction assermentée à Montpellier ?",
                a: "Le délai standard est de 2 à 3 jours ouvrables. Service express sous 48h et urgent sous 24h disponibles pour les dossiers pressés, notamment pour les démarches à la préfecture de l'Hérault.",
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

      {/* Autres villes */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Nos services dans d&apos;autres villes</h2>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/traducteur-assermente-paris" className="link">
              Paris &amp; IDF
            </Link>
            <Link href="/traducteur-assermente-lyon" className="link">
              Lyon &amp; Auvergne-Rhône-Alpes
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Besoin d&apos;un traducteur assermenté à Montpellier ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Envoyez-nous votre document et recevez un devis gratuit sous 2h. Nos traducteurs
              assermentés montpelliérains sont disponibles 6j/7.
            </p>
            <div className="actions">
              <Link href="/devis" className="btn">
                Demander un devis gratuit
              </Link>
              <Link href="/contact" className="btn btn-line">
                {" "}
                Nous écrire
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
