import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Blog traduction juridique : guides et conseils",
  description:
    "Guides pratiques, conseils et informations sur la traduction juridique, assermentée et certifiée. Tout savoir sur vos démarches de traduction officielle.",
  alternates: { canonical: "https://www.agence-traduction-juridique.fr/blog" },
};

const articles = [
  {
    slug: "traduction-assermentee-acte-de-mariage",
    title: "Traduction assermentée d'un acte de mariage : guide complet",
    excerpt:
      "Mariage mixte, naturalisation, regroupement familial, succession : quand et comment faire traduire un acte de mariage, quelle version fournir, prix et apostille.",
    category: "Guide",
  },
  {
    slug: "traduction-assermentee-releve-de-notes",
    title: "Traduction assermentée d'un relevé de notes : guide complet",
    excerpt:
      "Campus France, études à l'étranger, reconnaissance de diplôme : tout savoir sur la traduction officielle du relevé de notes, les pièges à éviter et les délais.",
    category: "Guide",
  },
  {
    slug: "difference-traduction-assermentee-certifiee",
    title: "Traduction assermentée ou certifiée : quelle différence ?",
    excerpt:
      "Comprendre les différences essentielles entre une traduction assermentée et une traduction certifiée pour choisir le bon service selon vos besoins.",
    category: "Guide",
  },
  {
    slug: "prix-traduction-assermentee",
    title: "Prix d'une traduction assermentée : de quoi dépend le devis",
    excerpt:
      "Les facteurs qui font varier le prix d'une traduction assermentée, ce qu'un devis doit contenir et comment comparer deux propositions.",
    category: "Prix",
  },
  {
    slug: "traduction-assermentee-permis-de-conduire",
    title: "Traduction assermentée du permis de conduire : guide complet",
    excerpt:
      "Tout ce que vous devez savoir pour faire traduire votre permis de conduire étranger par un traducteur assermenté en France.",
    category: "Guide",
  },
  {
    slug: "traducteur-assermente-comment-devenir",
    title: "Comment devenir traducteur assermenté en France ?",
    excerpt:
      "Les étapes, conditions et démarches pour devenir traducteur assermenté inscrit auprès d'une Cour d'appel en France.",
    category: "Métier",
  },
  {
    slug: "traduction-acte-de-naissance",
    title: "Traduction assermentée d'un acte de naissance : démarches",
    excerpt:
      "Guide pratique pour faire traduire un acte de naissance par un traducteur assermenté : procédure, délais, prix et conseils.",
    category: "Guide",
  },
  {
    slug: "traduction-assermentee-anglais",
    title: "Traduction assermentée anglais-français : tout savoir",
    excerpt:
      "Tout sur la traduction assermentée entre l'anglais et le français : spécificités juridiques, délais, devis et points de vigilance.",
    category: "Langues",
  },
  {
    slug: "apostille-traduction-assermentee",
    title: "Apostille et traduction assermentée : guide pratique",
    excerpt:
      "Comprendre le lien entre apostille et traduction assermentée : quand faut-il une apostille, comment l'obtenir et dans quels cas.",
    category: "Guide",
  },
  {
    slug: "traduction-diplome-etranger",
    title: "Faire traduire un diplôme étranger : procédure et délais",
    excerpt:
      "Comment faire traduire un diplôme étranger en France : traduction assermentée, équivalences, procédure et délais.",
    category: "Guide",
  },
  {
    slug: "traduction-contrat-commercial-international",
    title: "Traduction de contrats commerciaux internationaux",
    excerpt:
      "Les enjeux de la traduction juridique des contrats commerciaux internationaux : clauses clés, terminologie et erreurs à éviter.",
    category: "Entreprises",
  },
  {
    slug: "traducteur-assermente-cour-appel-liste",
    title: "Liste des traducteurs assermentés : Cour d'appel et démarches",
    excerpt:
      "Comment trouver un traducteur assermenté inscrit auprès de la Cour d'appel : listes officielles, vérifications et conseils.",
    category: "Guide",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        title={<>Guides de la traduction juridique</>}
        lead={
          <>
            Guides pratiques, conseils et informations pour vos démarches de traduction assermentée
            et certifiée.
          </>
        }
      />

      <section className="band">
        <div className="wrap">
          <div className="items">
            {articles.map((article) => (
              <Link key={article.slug} href={`/blog/${article.slug}`} className="item">
                <span className="note">{article.category}</span>
                <h2 className="h3">{article.title}</h2>
                <p className="txt">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
