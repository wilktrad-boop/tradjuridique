import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { Check } from "lucide-react";
import { ArticleHeader } from "@/components/ArticleHeader";
import { ArticleToc } from "@/components/ArticleToc";

export const metadata: Metadata = {
  title: "Traduction assermentée d'un acte de naissance : guide",
  description:
    "Comment faire traduire un acte de naissance par un traducteur assermenté ? Démarches, prix, délais et cas d'usage (mariage, naturalisation, études).",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/blog/traduction-acte-de-naissance",
  },
};

const sommaire = [
  {
    id: "quand-faut-il-traduire-un-acte-de-naissance",
    label: "Quand faut-il traduire un acte de naissance ?",
  },
  { id: "quelle-version-de-acte-de-naissance", label: "Quelle version de l'acte de naissance ?" },
  { id: "procedure-de-traduction", label: "Procédure de traduction" },
  { id: "prix-et-delais", label: "Prix et délais" },
  { id: "faut-il-une-apostille", label: "Faut-il une apostille ?" },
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
            mainEntity: [
              {
                "@type": "Question",
                name: "Quelle est la durée de validité d'une traduction d'acte de naissance ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "La traduction assermentée elle-même n'a pas de date d'expiration. En revanche, l'acte de naissance original doit souvent être récent (moins de 3 ou 6 mois selon l'organisme). Si vous devez refaire l'acte, la traduction devra également être refaite.",
                },
              },
              {
                "@type": "Question",
                name: "Peut-on envoyer une copie numérique de l'acte de naissance ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Oui, un scan ou une photo lisible de votre acte de naissance suffit pour la réalisation du devis et de la traduction. La traduction assermentée finale vous sera envoyée en PDF et/ou par courrier postal.",
                },
              },
            ],
          }),
        }}
      />
      <ArticleHeader
        title={<>Traduction assermentée d&apos;un acte de naissance : démarches</>}
        meta="Mis à jour le 11 décembre 2026 · 5 min de lecture"
      />

      <div className="wrap article py-12 lg:py-20">
        <ArticleToc items={sommaire} />
        <div className="article-body">
          <p className="lead">
            L&apos;<strong>acte de naissance</strong>{" "}est l&apos;un des documents les plus
            fréquemment soumis à la traduction assermentée. Que ce soit pour un mariage, une demande
            de naturalisation, une inscription universitaire ou une procédure d&apos;immigration, la
            traduction officielle de ce document est souvent indispensable.
          </p>

          <h2 id="quand-faut-il-traduire-un-acte-de-naissance">
            Quand faut-il traduire un acte de naissance ?
          </h2>
          <ul className="space-y-3">
            {[
              "Mariage en France avec un ressortissant étranger",
              "Demande de nationalité française (naturalisation)",
              "Demande de titre de séjour ou de visa",
              "Inscription dans un établissement scolaire ou universitaire",
              "Constitution d'un dossier de PACS",
              "Procédure d'adoption internationale",
              "Démarches notariales (succession, donation)",
            ].map((item) => (
              <li key={item} className="check">
                <Check aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <h2 id="quelle-version-de-acte-de-naissance">
            Quelle version de l&apos;acte de naissance ?
          </h2>
          <p>
            Il existe plusieurs types d&apos;actes de naissance : la{" "}
            <strong>copie intégrale</strong>, l&apos;<strong>extrait avec filiation</strong>{" "}et
            l&apos;<strong>extrait sans filiation</strong>. La version demandée dépend de
            l&apos;organisme destinataire. Pour un mariage ou une naturalisation, la copie intégrale
            est généralement requise.
          </p>
          <p>
            Assurez-vous de fournir un document récent (moins de 3 à 6 mois selon l&apos;organisme)
            pour éviter un rejet de votre dossier.
          </p>

          <h2 id="procedure-de-traduction">Procédure de traduction</h2>
          <p>
            La procédure est simple et rapide. Envoyez-nous une copie lisible de votre acte de
            naissance par email ou via notre formulaire de devis. Nous vous retournerons un devis
            gratuit sous 2 heures. Une fois le devis validé, le traducteur assermenté réalise la
            traduction, y appose son cachet officiel et sa signature.
          </p>

          <h2 id="prix-et-delais">Prix et délais</h2>
          <p>
            Le prix d&apos;une traduction assermentée d&apos;acte de naissance est établi{" "}
            <strong>sur devis</strong>. Il dépend de la langue, de la version de l&apos;acte
            (extrait ou copie intégrale), des mentions marginales et du délai. Le délai standard est
            de 2 à 3 jours ouvrables, avec un service express sous 24h si votre dossier est urgent.
          </p>

          <h2 id="faut-il-une-apostille">Faut-il une apostille ?</h2>
          <p>
            L&apos;apostille est un cachet officiel apposé par l&apos;autorité compétente du pays
            d&apos;origine (en France, les notaires) qui authentifie la signature et le sceau du
            document. Certains pays et certaines administrations l&apos;exigent en complément de la
            traduction assermentée. Pour les pays signataires de la Convention de La Haye,
            l&apos;apostille suffit. Pour les autres, une légalisation consulaire peut être
            nécessaire.
          </p>

          <div className="my-12! border-t border-line-2 pt-6">
            <p className="note mb-3">À lire aussi — Documents d&apos;état civil</p>
            <ul className="space-y-3">
              <li>
                <Link href="/blog/traduction-assermentee-acte-de-mariage">
                  Traduction assermentée d&apos;un acte de mariage
                </Link>
              </li>
              <li>
                <Link href="/blog/apostille-traduction-assermentee">
                  Apostille et traduction assermentée : guide pratique
                </Link>
              </li>
              <li>
                <Link href="/traduction-immigration">
                  Traduction pour démarches d&apos;immigration (visa, titre de séjour,
                  naturalisation)
                </Link>
              </li>
              <li>
                <Link href="/traduction-documents-officiels">
                  Tous nos services de traduction de documents officiels
                </Link>
              </li>
              <li>
                <Link href="/traduction-particuliers">
                  Traduction assermentée pour les particuliers
                </Link>
              </li>
              <li>
                <Link href="/blog/traduction-assermentee-anglais">
                  Traduction assermentée anglais-français
                </Link>
              </li>
            </ul>
          </div>

          <BlogCTA />

          <h2 id="questions-frequentes">Questions fréquentes</h2>

          <h3>Quelle est la durée de validité d&apos;une traduction d&apos;acte de naissance ?</h3>
          <p>
            La traduction assermentée elle-même n&apos;a pas de date d&apos;expiration. En revanche,
            l&apos;acte de naissance original doit souvent être récent (moins de 3 ou 6 mois). Si
            vous devez refaire l&apos;acte, la traduction devra également être refaite.
          </p>

          <h3>Peut-on envoyer une copie numérique ?</h3>
          <p>
            Oui, vous pouvez nous envoyer un scan ou une photo lisible de votre acte de naissance
            pour la réalisation du devis et de la traduction. La traduction assermentée finale vous
            sera envoyée en version numérique (PDF) et/ou par courrier postal.
          </p>
        </div>
      </div>
    </article>
  );
}
