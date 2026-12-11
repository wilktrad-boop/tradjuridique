import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { Check } from "lucide-react";
import { ArticleHeader } from "@/components/ArticleHeader";
import { ArticleToc } from "@/components/ArticleToc";

export const metadata: Metadata = {
  title: "Apostille et traduction assermentée : guide pratique",
  description:
    "Apostille en France : délivrée par les notaires depuis mai 2025, coût, délai, pays concernés et ordre des démarches avec la traduction assermentée.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/blog/apostille-traduction-assermentee",
  },
};

const faqItems = [
  {
    q: "L'apostille remplace-t-elle la traduction assermentée ?",
    a: "Non. L'apostille authentifie la signature et le sceau du document original, mais ne le traduit pas. Si le pays de destination ne parle pas la langue du document, une traduction assermentée reste nécessaire en complément.",
  },
  {
    q: "Combien coûte une apostille en France ?",
    a: "Pour un particulier, la redevance officielle est de 10 € HT par acte en délai normal et de 20 € HT en délai rapide, jusqu'à 3 actes. À partir du 4e acte, elle passe à 5 € HT et 10 € HT. Des frais de réexpédition, plafonnés à 5 € HT, peuvent s'ajouter.",
  },
  {
    q: "Quel est le délai pour obtenir une apostille en France ?",
    a: "Le délai normal est de 3 jours ouvrés et le délai rapide de 24 heures. Le délai normal court à partir du moment où la signature du document figure dans la base nationale des signatures publiques : prévoyez une marge si ce n'est pas encore le cas.",
  },
  {
    q: "Mon pays n'est pas signataire de la Convention de La Haye. Que faire ?",
    a: "Il faut en général faire légaliser le document : d'abord par le notariat, compétent depuis le 1er septembre 2025, puis par l'ambassade ou le consulat du pays de destination en France. Certains pays dispensent de toute formalité : vérifiez la règle applicable dans le récapitulatif par pays du ministère des Affaires étrangères.",
  },
  {
    q: "Peut-on apostiller une traduction assermentée ?",
    a: "Oui, à trois conditions : la traduction est faite par un traducteur assermenté, sa signature a été certifiée (certification matérielle de signature) et la traduction est présentée avec le document d'origine.",
  },
];

const signataires = [
  "Algérie (depuis juillet 2026)",
  "Allemagne",
  "Arabie saoudite",
  "Argentine",
  "Australie",
  "Autriche",
  "Belgique",
  "Brésil",
  "Canada",
  "Chili",
  "Chine",
  "Colombie",
  "Espagne",
  "États-Unis",
  "Grèce",
  "Inde",
  "Italie",
  "Japon",
  "Maroc",
  "Mexique",
  "Pays-Bas",
  "Pologne",
  "Portugal",
  "Roumanie",
  "Royaume-Uni",
  "Russie",
  "Sénégal",
  "Suisse",
  "Tunisie",
  "Turquie",
  "Ukraine",
];

const nonSignataires = ["Côte d'Ivoire", "Cameroun", "Mali", "Madagascar", "Égypte", "Liban"];

const sommaire = [
  { id: "est-ce-une-apostille", label: "Qu'est-ce qu'une apostille ?" },
  {
    id: "apostille-et-traduction-dans-quel-ordre",
    label: "Apostille et traduction : dans quel ordre ?",
  },
  { id: "quand-apostille-est-elle-necessaire", label: "Quand l'apostille est-elle nécessaire ?" },
  { id: "pays-signataires-et-non-signataires", label: "Pays signataires et non-signataires" },
  {
    id: "comment-obtenir-une-apostille-en-france",
    label: "Comment obtenir une apostille en France ?",
  },
  { id: "pays-hors-convention-la-legalisation", label: "Pays hors convention : la légalisation" },
  { id: "questions-frequentes", label: "Questions fréquentes" },
];

export default function Article() {
  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />

      <ArticleHeader
        title={<>Apostille et traduction assermentée : guide pratique</>}
        meta="Mis à jour le 11 décembre 2026 · 8 min de lecture"
      />

      <div className="wrap article py-12 lg:py-20">
        <ArticleToc items={sommaire} />
        <div className="article-body">
          <div className="aside my-8!">
            <p>
              <strong>
                Vous avez besoin d&apos;une apostille ou d&apos;une traduction pour un document
                officiel ?
              </strong>{" "}
              <Link href="/apostille">Voir notre service apostille →</Link>
            </p>
          </div>

          <p className="lead">
            Lorsque vous devez faire valoir un document officiel à l&apos;étranger, deux démarches
            complémentaires peuvent être nécessaires : l&apos;<strong>apostille</strong>{" "}et la{" "}
            <strong>traduction assermentée</strong>. Ce guide vous explique quand et comment
            combiner ces deux procédures.
          </p>

          <h2 id="est-ce-une-apostille">Qu&apos;est-ce qu&apos;une apostille ?</h2>
          <p>
            L&apos;apostille est un certificat d&apos;authenticité délivré par une autorité
            compétente (en France, le notariat depuis le 1er mai 2025) qui atteste de la véracité de
            la signature, de la qualité du signataire et de l&apos;identité du sceau apposé sur un
            document public. Elle a été instaurée par la{" "}
            <strong>Convention de La Haye du 5 octobre 1961</strong>, qui compte 130 parties en
            2026.
          </p>
          <p>
            Attention : l&apos;apostille <strong>n&apos;est pas une traduction</strong>. Elle
            authentifie uniquement la forme du document original. Si le pays destinataire ne
            comprend pas la langue du document, une traduction assermentée reste indispensable en
            complément.
          </p>

          <h2 id="apostille-et-traduction-dans-quel-ordre">
            Apostille et traduction : dans quel ordre ?
          </h2>
          <p>L&apos;ordre dépend du sens de la démarche :</p>
          <div className="my-8! space-y-4">
            <div className="panel p-5!">
              <p className="h3 mb-1 font-heading text-ink">Document français → pays étranger</p>
              <p className="txt">
                Faites d&apos;abord <strong>apostiller le document original</strong>{" "}par le
                notariat, puis faites-le{" "}
                <strong>traduire par un traducteur assermenté du pays de destination</strong>.
              </p>
            </div>
            <div className="panel p-5!">
              <p className="h3 mb-1 font-heading text-ink">Document étranger → France</p>
              <p className="txt">
                Le document doit être <strong>apostillé dans son pays d&apos;origine</strong>, puis{" "}
                <strong>traduit par un traducteur assermenté inscrit en France</strong>.
              </p>
            </div>
          </div>

          <h2 id="quand-apostille-est-elle-necessaire">
            Quand l&apos;apostille est-elle nécessaire ?
          </h2>
          <ul className="space-y-3">
            {[
              "Utilisation d'un document dans un pays signataire de la Convention de La Haye",
              "Mariage à l'étranger (actes d'état civil français)",
              "Inscription dans une université étrangère",
              "Création d'entreprise dans un autre pays",
              "Procédures judiciaires ou successorales internationales",
              "Adoption internationale",
            ].map((item) => (
              <li key={item} className="check">
                <Check aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <h2 id="pays-signataires-et-non-signataires">Pays signataires et non-signataires</h2>
          <p>
            La Convention de La Haye compte 130 parties. Plusieurs pays l&apos;ont rejointe
            récemment, dont la Chine et le Sénégal en 2023, puis l&apos;Algérie en 2026. La liste
            officielle est tenue à jour par la{" "}
            <a
              href="https://www.hcch.net/fr/instruments/conventions/status-table/?cid=41"
              target="_blank"
              rel="noopener"
            >
              Conférence de La Haye
            </a>
            .
          </p>
          <p>
            Dans l&apos;Union européenne, les documents d&apos;état civil (naissance, mariage,
            décès…) circulent entre États membres <strong>sans apostille</strong>. Vous pouvez aussi
            demander à la mairie un <strong>formulaire multilingue</strong>, qui évite souvent la
            traduction. L&apos;administration destinataire peut toutefois en demander une si
            nécessaire.
          </p>
          <div className="my-8! grid gap-4 sm:grid-cols-2">
            <div className="panel p-5!">
              <p className="h3 mb-3 font-heading text-ink">Parties à la convention — apostille</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {signataires.map((pays) => (
                  <span key={pays} className="txt">
                    {pays}
                  </span>
                ))}
              </div>
            </div>
            <div className="panel p-5!">
              <p className="h3 mb-3 font-heading text-ink">
                Hors convention — légalisation en général
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {nonSignataires.map((pays) => (
                  <span key={pays} className="txt">
                    {pays}
                  </span>
                ))}
              </div>
              <p className="txt">
                Liste non exhaustive. Des accords bilatéraux peuvent dispenser de formalité :
                vérifiez auprès de l&apos;ambassade concernée.
              </p>
            </div>
          </div>

          <h2 id="comment-obtenir-une-apostille-en-france">
            Comment obtenir une apostille en France ?
          </h2>
          <p>
            Depuis le <strong>1er mai 2025</strong>, l&apos;apostille est délivrée par les{" "}
            <strong>notaires</strong>, dans 15 centres régionaux. Les Cours d&apos;appel ne
            s&apos;en chargent plus. La{" "}
            <a
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1400"
              target="_blank"
              rel="noopener"
            >
              fiche officielle de Service-Public
            </a>{" "}
            détaille la démarche.
          </p>
          <div className="my-8! grid gap-4 sm:grid-cols-3">
            {[
              {
                label: "Redevance officielle",
                value: "10 € HT",
                note: "Par acte, en délai normal, jusqu'à 3 actes",
              },
              {
                label: "Délai normal",
                value: "3 jours ouvrés",
                note: "24 h en délai rapide (20 € HT)",
              },
              { label: "Qui la délivre", value: "Les notaires", note: "Depuis le 1er mai 2025" },
            ].map((item) => (
              <div key={item.label} className="panel p-5!">
                <p className="small">{item.label}</p>
                <p className="h3 mb-1 font-heading text-ink">{item.value}</p>
                <p className="txt">{item.note}</p>
              </div>
            ))}
          </div>
          <p>
            La demande se fait en ligne sur la plateforme du notariat ou au guichet de l&apos;un des
            centres. Les actes établis par un agent diplomatique ou consulaire ne peuvent pas être
            apostillés.
          </p>

          <h2 id="pays-hors-convention-la-legalisation">Pays hors convention : la légalisation</h2>
          <p>
            Pour les pays qui n&apos;ont pas rejoint la Convention de La Haye, une{" "}
            <strong>légalisation</strong>{" "}remplace en général l&apos;apostille. Elle demande une
            étape de plus, auprès du consulat.
          </p>
          <ol className="space-y-3">
            {[
              {
                n: "1",
                text: "Légalisation par le notariat, compétent depuis le 1er septembre 2025 à la place du ministère des Affaires étrangères.",
              },
              {
                n: "2",
                text: "Seconde légalisation par l'ambassade ou le consulat du pays de destination en France.",
              },
              { n: "3", text: "Traduction assermentée du document légalisé, si nécessaire." },
            ].map((step) => (
              <li key={step.n} className="flex items-start gap-4">
                <span className="w-5 shrink-0 font-heading text-stamp">{step.n}</span>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
          <div className="aside my-8!">
            <p>
              Le délai et le coût de l&apos;étape consulaire varient d&apos;un pays à l&apos;autre.
              Renseignez-vous auprès du consulat concerné avant d&apos;engager les démarches.
            </p>
          </div>

          <h2 id="questions-frequentes">Questions fréquentes</h2>
          <div className="space-y-6">
            {faqItems.map((item) => (
              <div key={item.q} className="border-t border-line-2 pt-5">
                <p className="h3 mb-1 font-heading text-ink">{item.q}</p>
                <p className="txt">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="my-12! border-t border-line-2 pt-6">
            <p className="note mb-3">À lire aussi</p>
            <ul className="space-y-3">
              <li>
                <Link href="/apostille">Notre service apostille et légalisation</Link>
              </li>
              <li>
                <Link href="/blog/traduction-acte-de-naissance">
                  Traduction assermentée d&apos;un acte de naissance
                </Link>
              </li>
              <li>
                <Link href="/traduction-documents-officiels">
                  Tous nos services de traduction de documents officiels
                </Link>
              </li>
            </ul>
          </div>

          <BlogCTA />
        </div>
      </div>
    </article>
  );
}
