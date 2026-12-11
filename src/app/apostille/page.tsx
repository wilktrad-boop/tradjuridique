import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Apostille et traduction assermentée de vos documents",
  description:
    "Apostille : délivrée par les notaires depuis mai 2025. Quand en avez-vous besoin, comment l'obtenir et comment la combiner avec une traduction assermentée.",
  alternates: { canonical: "https://www.agence-traduction-juridique.fr/apostille" },
};

const steps = [
  {
    step: "01",
    title: "Obtenez votre document original",
    description:
      "Le document public français (acte de naissance, diplôme, jugement…) doit être un original ou une copie certifiée conforme délivrée par l'autorité compétente.",
  },
  {
    step: "02",
    title: "Faites apposer l'apostille",
    description:
      "Faites votre demande auprès du notariat, en ligne ou au guichet d'un des 15 centres régionaux. Le délai normal est de 3 jours ouvrés.",
  },
  {
    step: "03",
    title: "Faites traduire le document",
    description:
      "Le pays destinataire exige généralement que le document apostillé soit accompagné d'une traduction assermentée dans la langue du pays cible.",
  },
  {
    step: "04",
    title: "Déposez votre dossier complet",
    description:
      "Transmettez le document apostillé et sa traduction assermentée à l'administration ou l'organisme étranger. Votre dossier est reconnu officiellement.",
  },
];

const countries = [
  "États-Unis",
  "Espagne",
  "Italie",
  "Portugal",
  "Allemagne",
  "Pays-Bas",
  "Belgique",
  "Suisse",
  "Maroc",
  "Tunisie",
  "Turquie",
  "Brésil",
  "Argentine",
  "Mexique",
  "Inde",
  "Russie",
  "Ukraine",
  "Pologne",
  "Roumanie",
  "Grèce",
];

const documentTypes = [
  {
    title: "Documents d'état civil",
    items: ["Actes de naissance", "Actes de mariage", "Actes de décès", "Livrets de famille"],
  },
  {
    title: "Documents judiciaires",
    items: [
      "Jugements de divorce",
      "Décisions de justice",
      "Casiers judiciaires",
      "Procurations notariées",
    ],
  },
  {
    title: "Documents administratifs",
    items: [
      "Diplômes et relevés de notes",
      "Certificats de scolarité",
      "Documents d'identité",
      "Extraits Kbis",
    ],
  },
];

export default function ApostillePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Apostille et traduction assermentée",
            provider: {
              "@type": "ProfessionalService",
              name: "ATJ - Agence de Traduction Juridique",
            },
            description:
              "Accompagnement pour l'apostille et la traduction assermentée de documents officiels à destination de l'étranger.",
            areaServed: "FR",
            serviceType: "Apostille et légalisation",
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/hero-dossier.webp"
        note={<>Légalisation internationale</>}
        title={<>Apostille et traduction assermentée pour vos documents</>}
        lead={
          <>
            Vous devez faire reconnaître un document officiel français à l&apos;étranger ? Comprenez
            le rôle de l&apos;apostille, quand elle est obligatoire, et comment la combiner avec une
            traduction assermentée pour que votre dossier soit accepté.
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
          <strong className="font-semibold text-ink">ATJ ne délivre pas l&apos;apostille</strong>{" "}—
          celle-ci est apposée par les notaires. En revanche, nous réalisons la{" "}
          <strong className="font-semibold text-ink">traduction assermentée</strong>{" "}qui
          l&apos;accompagne obligatoirement dans la plupart des pays.
        </p>
      </div>

      {/* Qu'est-ce que l'apostille */}
      <section className="band">
        <div className="wrap">
          <div className="split">
            <div className="sec-head">
              <h2 className="h2">Qu&apos;est-ce que l&apos;apostille ?</h2>
            </div>
            <div className="max-w-[700px] space-y-5 text-lg leading-[30px] text-ink-2">
              <p>
                L&apos;apostille est une certification officielle instaurée par la{" "}
                <strong className="font-medium text-ink">
                  Convention de La Haye du 5 octobre 1961
                </strong>
                . Elle authentifie l&apos;origine d&apos;un document public pour qu&apos;il soit
                reconnu dans un autre État signataire, sans autre légalisation consulaire.
              </p>
              <p>
                En France, l&apos;apostille est délivrée par les{" "}
                <strong className="font-medium text-ink">notaires depuis le 1er mai 2025</strong>,
                quel que soit le type d&apos;acte public. Les Cours d&apos;appel ne s&apos;en
                chargent plus. Voir la{" "}
                <a
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1400"
                  target="_blank"
                  rel="noopener"
                  className="link"
                >
                  fiche officielle de Service-Public
                </a>
                .
              </p>
              <p>
                Elle ne remplace pas la traduction : le pays destinataire exige généralement que le
                document apostillé soit{" "}
                <strong className="font-medium text-ink">
                  également traduit par un traducteur assermenté
                </strong>{" "}
                dans sa langue officielle.
              </p>
            </div>
            <div className="items">
              {[
                {
                  title: "Ce que l'apostille garantit",
                  desc: "L'authenticité de la signature et du cachet apposés sur le document original. Elle certifie que le signataire avait bien qualité pour signer.",
                },
                {
                  title: "Où est-elle reconnue ?",
                  desc: "Dans les 130 parties à la Convention de La Haye, dont la quasi-totalité des pays européens, les États-Unis, le Brésil, la Turquie, le Maroc et de nombreux autres.",
                },
                {
                  title: "Apostille ≠ traduction",
                  desc: "L'apostille certifie l'authenticité du document, pas son contenu dans une autre langue. La traduction assermentée reste nécessaire pour les pays non-francophones.",
                },
                {
                  title: "Délai d'obtention",
                  desc: "Le délai normal est de 3 jours ouvrés, et le délai rapide de 24 heures. Prévoyez une marge si la signature du document n'est pas encore enregistrée dans la base nationale.",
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

      {/* Process */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Comment faire légaliser un document à l&apos;étranger ?</h2>
            <p className="txt">
              Le processus complet en 4 étapes pour qu&apos;un document français soit reconnu
              officiellement à l&apos;étranger.
            </p>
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

      {/* Documents & pays */}
      <section className="band">
        <div className="wrap">
          <div className="space-y-16 lg:space-y-24">
            {/* Documents */}
            <div className="split">
              <div className="sec-head">
                <h2 className="h2">Documents concernés</h2>
              </div>
              <div className="items">
                {documentTypes.map((cat) => (
                  <div key={cat.title} className="item">
                    <h3 className="h3">{cat.title}</h3>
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

            {/* Pays */}
            <div className="split">
              <div className="sec-head">
                <h2 className="h2">Pays parties à la convention (sélection)</h2>
                <p className="txt">
                  La Convention de La Haye compte 130 parties. Pour les <strong>autres pays</strong>
                  , une légalisation reste en général nécessaire. Dans l&apos;Union européenne, les
                  actes d&apos;état civil circulent sans apostille.
                </p>
              </div>
              <div className="checks grid-cols-2 gap-x-6! lg:grid-cols-3!">
                {countries.map((country) => (
                  <div key={country} className="check text-ink!">
                    {country}
                  </div>
                ))}
              </div>
              <p className="txt">
                Liste non exhaustive. L&apos;Algérie a rejoint la convention en juillet 2026.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Questions fréquentes sur l&apos;apostille</h2>
          </div>
          <div className="faq">
            {[
              {
                q: "Faut-il d'abord l'apostille ou d'abord la traduction ?",
                a: "En principe, il faut d'abord obtenir l'apostille sur le document original, puis faire réaliser la traduction assermentée du document apostillé. Certains pays acceptent que les deux démarches soient faites en parallèle. ATJ peut vous conseiller selon votre destination.",
              },
              {
                q: "L'apostille est-elle obligatoire pour tous les pays ?",
                a: "Non. Elle concerne les pays parties à la Convention de La Haye. Dans l'Union européenne, les actes d'état civil en sont dispensés. Pour les pays hors convention, une légalisation par le notariat puis par le consulat est en général nécessaire. Certains accords bilatéraux dispensent de toute formalité.",
              },
              {
                q: "Où faire apostiller un acte de naissance français ?",
                a: "Auprès du notariat, en ligne ou au guichet d'un des 15 centres régionaux, quel que soit votre lieu de naissance. Si l'acte est destiné à un pays de l'Union européenne, l'apostille n'est pas nécessaire.",
              },
              {
                q: "Combien coûte une apostille en France ?",
                a: "Pour un particulier, la redevance officielle est de 10 € HT par acte en délai normal et de 20 € HT en délai rapide, jusqu'à 3 actes. La traduction assermentée est facturée séparément, sur devis.",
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
            <h2 className="h2">Besoin d&apos;une traduction pour accompagner votre apostille ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Envoyez-nous votre document apostillé et recevez un devis gratuit sous 2h. Nos
              traducteurs assermentés prennent en charge toutes les langues et tous les pays.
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
