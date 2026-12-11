import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { Check } from "lucide-react";
import { ArticleHeader } from "@/components/ArticleHeader";
import { ArticleToc } from "@/components/ArticleToc";

export const metadata: Metadata = {
  title: "Faire traduire un diplôme étranger : procédure, délais",
  description:
    "Guide complet pour la traduction assermentée de diplômes étrangers en France : procédure, équivalences, prix, délais et organismes compétents.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/blog/traduction-diplome-etranger",
  },
};

const sommaire = [
  {
    id: "quand-faut-il-traduire-un-diplome-etranger",
    label: "Quand faut-il traduire un diplôme étranger ?",
  },
  {
    id: "traduction-et-equivalence-ne-pas-confondre",
    label: "Traduction et équivalence : ne pas confondre",
  },
  { id: "documents-a-faire-traduire", label: "Documents à faire traduire" },
  { id: "prix-et-delais", label: "Prix et délais" },
];

export default function Article() {
  return (
    <article>
      <ArticleHeader
        title={<>Faire traduire un diplôme étranger : procédure et délais</>}
        meta="Mis à jour le 11 décembre 2026 · 6 min de lecture"
      />

      <div className="wrap article py-12 lg:py-20">
        <ArticleToc items={sommaire} />
        <div className="article-body">
          <p className="lead">
            Vous avez obtenu un <strong>diplôme à l&apos;étranger</strong>{" "}et souhaitez le faire
            valoir en France ? La traduction assermentée de vos diplômes et relevés de notes est une
            étape incontournable pour de nombreuses démarches : poursuite d&apos;études, recherche
            d&apos;emploi, demande d&apos;équivalence ou naturalisation.
          </p>

          <h2 id="quand-faut-il-traduire-un-diplome-etranger">
            Quand faut-il traduire un diplôme étranger ?
          </h2>
          <ul className="space-y-3">
            {[
              "Inscription dans une université ou école française",
              "Demande d'équivalence de diplôme (ENIC-NARIC)",
              "Candidature à un concours de la fonction publique",
              "Exercice d'une profession réglementée en France",
              "Dossier de naturalisation française",
              "Recrutement par une entreprise française",
            ].map((item) => (
              <li key={item} className="check">
                <Check aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <h2 id="traduction-et-equivalence-ne-pas-confondre">
            Traduction et équivalence : ne pas confondre
          </h2>
          <p>
            La <strong>traduction assermentée</strong>{" "}du diplôme est différente de l&apos;
            <strong>attestation de comparabilité</strong>{" "}(anciennement &laquo; équivalence &raquo;)
            délivrée par le centre ENIC-NARIC France. La traduction rend le document compréhensible
            en français ; l&apos;attestation de comparabilité évalue le niveau du diplôme dans le
            système français.
          </p>
          <p>
            Pour obtenir l&apos;attestation de comparabilité, vous devrez fournir la traduction
            assermentée de votre diplôme. Les deux démarches sont donc complémentaires.
          </p>

          <h2 id="documents-a-faire-traduire">Documents à faire traduire</h2>
          <p>
            Selon votre démarche, vous pourrez avoir besoin de faire traduire un ou plusieurs des
            documents suivants : le diplôme lui-même, le supplément au diplôme, les relevés de
            notes, les attestations de réussite et les programmes de formation.
          </p>

          <h2 id="prix-et-delais">Prix et délais</h2>
          <p>
            Le prix de la traduction assermentée d&apos;un diplôme est établi{" "}
            <strong>sur devis</strong>, selon la langue et la complexité du document. Les relevés de
            notes et programmes de formation sont chiffrés selon leur longueur. Comptez 2 à 3 jours
            ouvrables en délai standard.
          </p>

          <div className="my-12! border-t border-line-2 pt-6">
            <p className="note mb-3">À lire aussi — Documents académiques</p>
            <ul className="space-y-3">
              <li>
                <Link href="/blog/traduction-assermentee-releve-de-notes">
                  Traduction assermentée d&apos;un relevé de notes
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
        </div>
      </div>
    </article>
  );
}
