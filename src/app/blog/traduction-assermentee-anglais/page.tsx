import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { Check } from "lucide-react";
import { ArticleHeader } from "@/components/ArticleHeader";
import { ArticleToc } from "@/components/ArticleToc";

export const metadata: Metadata = {
  title: "Traduction assermentée anglais-français : tout savoir",
  description:
    "Traduction assermentée anglais-français et français-anglais : spécificités juridiques, documents concernés, devis et délais. Guide complet.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/blog/traduction-assermentee-anglais",
  },
};

const sommaire = [
  {
    id: "specificites-de-la-traduction-juridique-anglais-francais",
    label: "Spécificités de la traduction juridique anglais-français",
  },
  { id: "documents-frequemment-traduits", label: "Documents fréquemment traduits" },
  { id: "prix-et-delais", label: "Prix et délais" },
  {
    id: "anglais-britannique-vs-anglais-americain",
    label: "Anglais britannique vs anglais américain",
  },
];

export default function Article() {
  return (
    <article>
      <ArticleHeader
        title={<>Traduction assermentée anglais-français : tout savoir</>}
        meta="Mis à jour le 11 décembre 2026 · 5 min de lecture"
      />

      <div className="wrap article py-12 lg:py-20">
        <ArticleToc items={sommaire} />
        <div className="article-body">
          <p className="lead">
            La paire <strong>anglais-français</strong>{" "}est la combinaison linguistique la plus
            demandée en traduction assermentée en France. Que vous ayez besoin de traduire un
            document américain, britannique, canadien ou australien, notre équipe de traducteurs
            assermentés maîtrise les subtilités juridiques de chaque système.
          </p>

          <h2 id="specificites-de-la-traduction-juridique-anglais-francais">
            Spécificités de la traduction juridique anglais-français
          </h2>
          <p>
            La traduction juridique entre l&apos;anglais et le français présente des défis
            particuliers liés aux différences entre les systèmes juridiques. Le droit anglo-saxon
            (common law) et le droit français (droit civil) reposent sur des concepts
            fondamentalement différents, ce qui nécessite une expertise spécifique.
          </p>
          <p>
            Par exemple, certains termes juridiques anglais n&apos;ont pas d&apos;équivalent direct
            en français et inversement. Le traducteur assermenté doit maîtriser ces nuances pour
            produire une traduction fidèle et juridiquement cohérente.
          </p>

          <h2 id="documents-frequemment-traduits">Documents fréquemment traduits</h2>
          <ul className="space-y-3">
            {[
              "Actes de naissance et de mariage (USA, UK, Canada, Australie)",
              "Diplômes et relevés de notes universitaires",
              "Contrats commerciaux internationaux",
              "Décisions de justice et jugements",
              "Brevets et documents de propriété intellectuelle",
              "Procurations et mandats (Power of Attorney)",
              "Casiers judiciaires (Criminal Record Check)",
              "Certificats de divorce (Decree Absolute)",
            ].map((item) => (
              <li key={item} className="check">
                <Check aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <h2 id="prix-et-delais">Prix et délais</h2>
          <p>
            L&apos;anglais étant une langue courante, les traducteurs assermentés sont nombreux et
            les délais plus courts que pour une langue rare : comptez 1 à 3 jours ouvrables en
            standard. Le prix est établi <strong>sur devis</strong>, selon le type de document, sa
            longueur et le délai souhaité.
          </p>

          <h2 id="anglais-britannique-vs-anglais-americain">
            Anglais britannique vs anglais américain
          </h2>
          <p>
            Les systèmes juridiques du Royaume-Uni et des États-Unis présentent des différences
            notables dans leur terminologie. Un acte de naissance britannique (Birth Certificate)
            n&apos;a pas le même format qu&apos;un américain. Nos traducteurs assermentés
            connaissent ces variations et adaptent leur traduction en conséquence.
          </p>

          <div className="my-12! border-t border-line-2 pt-6">
            <p className="note mb-3">À lire aussi</p>
            <ul className="space-y-3">
              <li>
                <Link href="/traduction-assermentee">Notre service de traduction assermentée</Link>
              </li>
              <li>
                <Link href="/blog/traduction-acte-de-naissance">
                  Traduction assermentée d&apos;un acte de naissance
                </Link>
              </li>
              <li>
                <Link href="/blog/traduction-assermentee-acte-de-mariage">
                  Traduction assermentée d&apos;un acte de mariage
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
