import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { Check } from "lucide-react";
import { ArticleHeader } from "@/components/ArticleHeader";
import { ArticleToc } from "@/components/ArticleToc";

export const metadata: Metadata = {
  title: "Traduction assermentée ou certifiée : quelle différence ?",
  description:
    "Découvrez les différences entre traduction assermentée et traduction certifiée : valeur légale, usage, prix. Guide complet pour choisir le bon type de traduction.",
  alternates: {
    canonical:
      "https://www.agence-traduction-juridique.fr/blog/difference-traduction-assermentee-certifiee",
  },
};

const sommaire = [
  { id: "est-ce-une-traduction-assermentee", label: "Qu'est-ce qu'une traduction assermentée ?" },
  { id: "est-ce-une-traduction-certifiee", label: "Qu'est-ce qu'une traduction certifiée ?" },
  { id: "tableau-comparatif", label: "Tableau comparatif" },
  {
    id: "quand-choisir-une-traduction-assermentee",
    label: "Quand choisir une traduction assermentée ?",
  },
  {
    id: "quand-choisir-une-traduction-certifiee",
    label: "Quand choisir une traduction certifiée ?",
  },
  { id: "notre-conseil", label: "Notre conseil" },
  { id: "questions-frequentes", label: "Questions fréquentes" },
];

export default function Article() {
  return (
    <article>
      <ArticleHeader
        title={<>Traduction assermentée ou certifiée : quelle différence ?</>}
        meta="Mis à jour le 11 décembre 2026 · 6 min de lecture"
      />

      <div className="wrap article py-12 lg:py-20">
        <ArticleToc items={sommaire} />
        <div className="article-body">
          <p className="lead">
            Lorsque vous devez faire traduire un document officiel, deux termes reviennent souvent :{" "}
            <strong>traduction assermentée</strong>{" "}et <strong>traduction certifiée</strong>. Bien
            qu&apos;ils soient parfois utilisés de manière interchangeable, ces deux types de
            traduction présentent des différences fondamentales qu&apos;il est essentiel de
            comprendre pour choisir le service adapté à vos besoins.
          </p>

          <h2 id="est-ce-une-traduction-assermentee">
            Qu&apos;est-ce qu&apos;une traduction assermentée ?
          </h2>
          <p>
            Une <strong>traduction assermentée</strong>{" "}est une traduction réalisée par un
            traducteur inscrit sur la liste officielle des experts judiciaires d&apos;une{" "}
            <strong>Cour d&apos;appel</strong>. Ce traducteur a prêté serment devant un tribunal, ce
            qui confère à ses traductions une <strong>valeur légale officielle</strong>.
          </p>
          <p>
            La traduction assermentée porte le cachet officiel du traducteur, sa signature et son
            numéro d&apos;inscription auprès de la Cour d&apos;appel. Elle est indissociable du
            document original et est reconnue par toutes les administrations françaises et par de
            nombreuses institutions étrangères.
          </p>

          <h2 id="est-ce-une-traduction-certifiee">
            Qu&apos;est-ce qu&apos;une traduction certifiée ?
          </h2>
          <p>
            Une <strong>traduction certifiée conforme</strong>{" "}est une traduction accompagnée
            d&apos;une attestation signée par le traducteur professionnel, certifiant que la
            traduction est fidèle et complète par rapport au document original. Contrairement à la
            traduction assermentée, elle ne nécessite pas que le traducteur soit inscrit auprès
            d&apos;un tribunal.
          </p>

          <h2 id="tableau-comparatif">Tableau comparatif</h2>
          <div className="tbl my-8!">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Assermentée</th>
                  <th>Certifiée</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Valeur légale", "Officielle", "Variable selon l'organisme"],
                  ["Traducteur", "Inscrit à la Cour d'appel", "Professionnel qualifié"],
                  ["Cachet officiel", "Oui, avec n° d'inscription", "Attestation signée"],
                  ["Acceptée par les tribunaux", "Oui", "Non garanti"],
                  ["Prix", "Sur devis", "Sur devis, souvent moins élevé"],
                  ["Délai", "2-5 jours", "1-3 jours"],
                ].map(([critere, asser, cert]) => (
                  <tr key={critere}>
                    <td className="font-medium text-ink">{critere}</td>
                    <td>{asser}</td>
                    <td>{cert}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 id="quand-choisir-une-traduction-assermentee">
            Quand choisir une traduction assermentée ?
          </h2>
          <ul className="space-y-3">
            {[
              "Procédures judiciaires et administratives en France",
              "Dossier de naturalisation ou titre de séjour",
              "Actes d'état civil pour un mariage en France",
              "Inscription dans une université publique française",
              "Démarches auprès d'un notaire",
              "Documents exigés par un tribunal ou une préfecture",
            ].map((item) => (
              <li key={item} className="check">
                <Check aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <h2 id="quand-choisir-une-traduction-certifiee">
            Quand choisir une traduction certifiée ?
          </h2>
          <ul className="space-y-3">
            {[
              "Candidature dans une université privée ou à l'étranger",
              "Dossier d'embauche dans une entreprise internationale",
              "Usage interne dans une société",
              "Traduction de documents commerciaux non contentieux",
            ].map((item) => (
              <li key={item} className="check">
                <Check aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <h2 id="notre-conseil">Notre conseil</h2>
          <p>
            En cas de doute, privilégiez toujours la <strong>traduction assermentée</strong>. Elle
            est acceptée dans tous les cas où une traduction certifiée est demandée, mais
            l&apos;inverse n&apos;est pas vrai. C&apos;est un investissement qui vous évitera de
            devoir refaire la traduction ultérieurement.
          </p>

          <div className="my-12! border-t border-line-2 pt-6">
            <p className="note mb-3">À lire aussi</p>
            <ul className="space-y-3">
              <li>
                <Link href="/traduction-assermentee">Notre service de traduction assermentée</Link>
              </li>
              <li>
                <Link href="/traduction-certifiee">
                  Notre service de traduction certifiée conforme
                </Link>
              </li>
              <li>
                <Link href="/blog/prix-traduction-assermentee">
                  Prix d&apos;une traduction assermentée : de quoi dépend le devis
                </Link>
              </li>
              <li>
                <Link href="/blog/traduction-contrat-commercial-international">
                  Traduction de contrats commerciaux internationaux
                </Link>
              </li>
            </ul>
          </div>

          <BlogCTA />

          <h2 id="questions-frequentes">Questions fréquentes</h2>

          <h3>Une traduction certifiée a-t-elle une valeur légale ?</h3>
          <p>
            Cela dépend de l&apos;organisme demandeur. Certaines administrations acceptent une
            traduction certifiée, d&apos;autres exigent une traduction assermentée. Vérifiez
            toujours les exigences spécifiques avant de commander.
          </p>

          <h3>Peut-on faire certifier une traduction a posteriori ?</h3>
          <p>
            Non, une traduction assermentée doit être réalisée dès le départ par un traducteur
            assermenté. Un traducteur assermenté ne peut pas apposer son cachet sur une traduction
            qu&apos;il n&apos;a pas réalisée lui-même.
          </p>
        </div>
      </div>
    </article>
  );
}
