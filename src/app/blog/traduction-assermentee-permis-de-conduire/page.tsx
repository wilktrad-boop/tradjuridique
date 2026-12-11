import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { Check } from "lucide-react";
import { ArticleHeader } from "@/components/ArticleHeader";
import { ArticleToc } from "@/components/ArticleToc";

export const metadata: Metadata = {
  title: "Traduction assermentée du permis de conduire : guide",
  description:
    "Comment faire traduire votre permis de conduire par un traducteur assermenté ? Procédure, prix, délais et conseils pour l'échange de permis étranger en France.",
  alternates: {
    canonical:
      "https://www.agence-traduction-juridique.fr/blog/traduction-assermentee-permis-de-conduire",
  },
};

const sommaire = [
  {
    id: "quand-faut-il-faire-traduire-son-permis-de-conduire",
    label: "Quand faut-il faire traduire son permis de conduire ?",
  },
  { id: "procedure-etape-par-etape", label: "Procédure étape par étape" },
  { id: "prix-et-delais", label: "Prix et délais" },
  { id: "cas-particuliers", label: "Cas particuliers" },
];

export default function Article() {
  return (
    <article>
      <ArticleHeader
        title={<>Traduction assermentée du permis de conduire : guide complet</>}
        meta="Mis à jour le 11 décembre 2026 · 5 min de lecture"
      />

      <div className="wrap article py-12 lg:py-20">
        <ArticleToc items={sommaire} />
        <div className="article-body">
          <p className="lead">
            Si vous vous installez en France avec un <strong>permis de conduire étranger</strong>,
            vous devrez dans la plupart des cas le faire traduire par un{" "}
            <strong>traducteur assermenté</strong>. Cette traduction officielle est indispensable
            pour demander l&apos;échange de votre permis auprès de la préfecture.
          </p>

          <h2 id="quand-faut-il-faire-traduire-son-permis-de-conduire">
            Quand faut-il faire traduire son permis de conduire ?
          </h2>
          <p>
            La traduction assermentée de votre permis de conduire est nécessaire dans les cas
            suivants :
          </p>
          <ul className="space-y-3">
            {[
              "Demande d'échange de permis étranger contre un permis français",
              "Permis rédigé dans un alphabet non latin (arabe, chinois, japonais, cyrillique...)",
              "Permis non conforme aux conventions de Vienne ou de Genève",
              "Contrôle routier si votre permis n'est pas en français",
              "Location de véhicule en France avec un permis étranger",
            ].map((item) => (
              <li key={item} className="check">
                <Check aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <h2 id="procedure-etape-par-etape">Procédure étape par étape</h2>

          <h3>1. Rassemblez les documents</h3>
          <p>
            Vous aurez besoin de l&apos;original de votre permis de conduire (recto-verso) en bonne
            qualité. Une copie lisible suffit pour l&apos;envoi au traducteur, mais l&apos;original
            sera nécessaire pour la préfecture.
          </p>

          <h3>2. Faites appel à un traducteur assermenté</h3>
          <p>
            Le traducteur doit impérativement être inscrit sur la liste des experts judiciaires
            d&apos;une Cour d&apos;appel française. Chez ATJ, tous nos traducteurs remplissent cette
            condition et connaissent parfaitement le format exigé par les préfectures.
          </p>

          <h3>3. Recevez votre traduction</h3>
          <p>
            La traduction assermentée de votre permis vous sera remise avec le cachet officiel et la
            signature du traducteur. Elle est généralement prête sous 24 à 48 heures.
          </p>

          <h3>4. Déposez votre dossier</h3>
          <p>
            Rendez-vous sur le site de l&apos;ANTS (Agence Nationale des Titres Sécurisés) pour
            déposer votre demande d&apos;échange de permis en ligne, en joignant la traduction
            assermentée.
          </p>

          <h2 id="prix-et-delais">Prix et délais</h2>
          <p>
            Le prix d&apos;une traduction assermentée de permis de conduire est établi{" "}
            <strong>sur devis</strong>, selon la langue source et le format du permis (ancien
            modèle, carte, mentions au verso). Le délai standard est de 1 à 2 jours ouvrables, avec
            possibilité de service express sous 24h.
          </p>

          <div className="my-12! border-t border-line-2 pt-6">
            <p className="note mb-3">À lire aussi — Documents d&apos;état civil</p>
            <ul className="space-y-3">
              <li>
                <Link href="/traduction-documents-officiels">
                  Tous nos services de traduction de documents officiels
                </Link>
              </li>
              <li>
                <Link href="/blog/traduction-acte-de-naissance">
                  Traduction assermentée d&apos;un acte de naissance
                </Link>
              </li>
              <li>
                <Link href="/blog/apostille-traduction-assermentee">
                  Apostille et traduction assermentée : quand en avez-vous besoin ?
                </Link>
              </li>
              <li>
                <Link href="/traduction-particuliers">
                  Traduction assermentée pour les particuliers
                </Link>
              </li>
            </ul>
          </div>

          <BlogCTA />

          <h2 id="cas-particuliers">Cas particuliers</h2>

          <h3>Permis international</h3>
          <p>
            Si vous possédez un permis de conduire international (PCI), la traduction n&apos;est
            généralement pas nécessaire car ce document est déjà multilingue. Cependant, le PCI
            n&apos;est valable que temporairement et ne remplace pas l&apos;échange de permis.
          </p>

          <h3>Permis européen</h3>
          <p>
            Les permis délivrés par les pays de l&apos;Union européenne et de l&apos;Espace
            économique européen sont directement reconnus en France sans traduction ni échange
            obligatoire.
          </p>
        </div>
      </div>
    </article>
  );
}
