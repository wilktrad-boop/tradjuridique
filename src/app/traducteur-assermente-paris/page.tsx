import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traducteur assermenté à Paris : traduction officielle",
  description:
    "Traducteur assermenté à Paris inscrit près la Cour d'appel de Paris. Traduction officielle pour préfecture, tribunal, OFPRA. Devis gratuit, délai 48h.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/traducteur-assermente-paris",
  },
};

const features = [
  {
    title: "Inscrits près la Cour d'appel de Paris",
    description:
      "Nos traducteurs parisiens figurent sur la liste officielle des experts judiciaires de la Cour d'appel de Paris, la plus importante de France.",
  },
  {
    title: "Livraison express à Paris",
    description:
      "Réponse sous 2h, livraison numérique sous 24 à 48h. Pour les urgences, remise en main propre possible dans Paris intra-muros.",
  },
  {
    title: "Traductions reconnues partout",
    description:
      "Acceptées par toutes les préfectures d'Île-de-France, le Tribunal judiciaire de Paris, l'OFPRA de Fontenay-sous-Bois et les consulats parisiens.",
  },
  {
    title: "Couverture Île-de-France",
    description:
      "Paris et toute l'Île-de-France : Paris, Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Seine-et-Marne, Yvelines, Essonne, Val-d'Oise.",
  },
  {
    title: "30+ langues disponibles",
    description:
      "Nos traducteurs assermentés parisiens couvrent plus de 30 langues, dont les principales langues de l'immigration en Île-de-France.",
  },
  {
    title: "Confidentialité absolue",
    description:
      "Secret professionnel garanti. Vos documents sont traités de façon sécurisée et ne sont jamais partagés avec des tiers.",
  },
];

const administrations = [
  "Préfecture de Paris (75)",
  "Préfecture des Hauts-de-Seine (92)",
  "Préfecture de Seine-Saint-Denis (93)",
  "Préfecture du Val-de-Marne (94)",
  "Tribunal judiciaire de Paris",
  "Cour d'appel de Paris",
  "OFPRA (Fontenay-sous-Bois)",
  "Ambassades et consulats à Paris",
  "Mairies d'arrondissement",
  "Universités parisiennes",
  "Notaires et huissiers (Paris)",
  "Ministère de la Justice",
];

const neighborhoods = [
  "Paris 1er–4e (Centre)",
  "Paris 5e–6e (Latin)",
  "Paris 7e–8e (Ouest)",
  "Paris 9e–10e (Nord)",
  "Paris 11e–12e (Est)",
  "Paris 13e–14e (Sud)",
  "Paris 15e–16e (Passy)",
  "Paris 17e–18e (Montmartre)",
  "Paris 19e–20e (Belleville)",
  "Boulogne-Billancourt",
  "Nanterre",
  "Versailles",
  "Saint-Denis",
  "Créteil",
  "Vincennes",
];

export default function TraducteurParis() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "ATJ - Agence de Traduction Juridique Paris",
            "@id": "https://www.agence-traduction-juridique.fr",
            url: "https://www.agence-traduction-juridique.fr",
            description:
              "Traducteurs assermentés à Paris inscrits près la Cour d'appel de Paris. Traduction officielle pour préfecture, tribunal, OFPRA.",
            areaServed: [
              { "@type": "City", name: "Paris" },
              { "@type": "AdministrativeArea", name: "Île-de-France" },
            ],
            serviceType: "Traduction assermentée",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Paris",
              addressRegion: "Île-de-France",
              addressCountry: "FR",
            },
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Comment trouver un traducteur assermenté à Paris ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Un traducteur assermenté à Paris doit être inscrit sur la liste des experts judiciaires de la Cour d'appel de Paris. Vous pouvez consulter cette liste sur le site de la Cour d'appel ou passer par ATJ, dont tous les traducteurs parisiens y figurent.",
                },
              },
              {
                "@type": "Question",
                name: "La préfecture de Paris accepte-t-elle vos traductions ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Oui. Nos traductions sont acceptées par la Préfecture de Paris (75) et toutes les préfectures d'Île-de-France, ainsi que par les sous-préfectures et mairies habilitées.",
                },
              },
              {
                "@type": "Question",
                name: "Puis-je récupérer ma traduction en main propre à Paris ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Oui, la remise en main propre est possible sur rendez-vous pour les clients parisiens. Pour la grande majorité des dossiers, la livraison numérique (PDF signé et cacheté) est acceptée et vous évite un déplacement.",
                },
              },
              {
                "@type": "Question",
                name: "Quel est le délai pour une traduction assermentée à Paris ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Le délai standard est de 2 à 3 jours ouvrables pour les documents courants. Nous proposons un service express sous 48h et urgent sous 24h, particulièrement adapté aux procédures parisiennes à délais serrés.",
                },
              },
            ],
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/hero-bureau.webp"
        note={<>Paris &amp; Île-de-France</>}
        title={<>Traducteur assermenté à Paris — inscrit près la Cour d&apos;appel</>}
        lead={
          <>
            Nos traducteurs assermentés parisiens réalisent vos traductions officielles pour toutes
            vos démarches en Île-de-France : préfecture, tribunal, OFPRA, consulat. Devis gratuit,
            réponse sous 2h.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis gratuit
        </Link>
        <Link href="/contact" className="btn btn-line">
          {" "}
          Nous contacter
        </Link>
      </PageHero>

      {/* Trust strip */}
      <div className="border-b border-line bg-sheet">
        <ul className="wrap grid gap-x-8 gap-y-2 py-5 text-[15px] leading-6 text-ink-2 sm:grid-cols-2 lg:flex lg:justify-between">
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Inscrits Cour d&apos;appel de Paris
          </li>
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Acceptés par toutes les préfectures IDF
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
            <h2 className="h2">Votre traducteur assermenté à Paris</h2>
            <p className="txt">
              Un service local, rapide et reconnu par toutes les administrations parisiennes et
              franciliennes.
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
              <h2 className="h2">Administrations et organismes acceptant nos traductions</h2>
              <p className="txt">
                Nos traductions assermentées sont reconnues par l&apos;ensemble des administrations
                d&apos;Île-de-France et des organismes officiels parisiens.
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
              Nous intervenons dans tout Paris et l&apos;Île-de-France. Livraison numérique partout,
              remise en main propre sur rendez-vous à Paris.
            </p>
          </div>
          <div className="checks">
            {neighborhoods.map((zone) => (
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
                q: "Comment trouver un traducteur assermenté à Paris ?",
                a: "Un traducteur assermenté à Paris doit être inscrit sur la liste des experts judiciaires de la Cour d'appel de Paris. Vous pouvez consulter cette liste sur le site de la Cour d'appel ou passer par ATJ, dont tous les traducteurs parisiens y figurent.",
              },
              {
                q: "La préfecture de Paris accepte-t-elle vos traductions ?",
                a: "Oui. Nos traductions sont acceptées par la Préfecture de Paris (75) et toutes les préfectures d'Île-de-France, ainsi que par les sous-préfectures et mairies habilitées.",
              },
              {
                q: "Puis-je récupérer ma traduction en main propre à Paris ?",
                a: "Oui, la remise en main propre est possible sur rendez-vous pour les clients parisiens. Pour la grande majorité des dossiers, la livraison numérique (PDF signé et cacheté) est acceptée et vous évite un déplacement.",
              },
              {
                q: "Quel est le délai pour une traduction assermentée à Paris ?",
                a: "Le délai standard est de 2 à 3 jours ouvrables pour les documents courants. Nous proposons un service express sous 48h et urgent sous 24h, particulièrement adapté aux procédures parisiennes à délais serrés.",
              },
            ].map((faq) => (
              <details key={faq.q}>
                <summary className="h3">{faq.q}</summary>
                <p className="txt">{faq.a}</p>
              </details>
            ))}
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
            <Link href="/traducteur-assermente-lyon" className="link">
              Lyon &amp; Auvergne-Rhône-Alpes
            </Link>
            <Link href="/traducteur-assermente-montpellier" className="link">
              Montpellier &amp; Occitanie
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Besoin d&apos;un traducteur assermenté à Paris ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Envoyez-nous votre document et recevez un devis gratuit sous 2h. Nos traducteurs
              assermentés parisiens sont disponibles 6j/7 pour répondre à toutes vos urgences.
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
