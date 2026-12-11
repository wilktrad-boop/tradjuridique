import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { ArticleHeader } from "@/components/ArticleHeader";
import { ArticleToc } from "@/components/ArticleToc";

export const metadata: Metadata = {
  title: "Prix d'une traduction assermentée : le devis expliqué",
  description:
    "Combien coûte une traduction assermentée ? Pas de tarif officiel : langue, longueur, complexité et délai font le prix. Comment lire et comparer un devis.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/blog/prix-traduction-assermentee",
  },
};

const faqItems = [
  {
    q: "Les tarifs des traducteurs assermentés sont-ils réglementés ?",
    a: "Non, les tarifs sont libres en France. Il n'existe pas de grille tarifaire officielle, ce qui explique les écarts entre professionnels. C'est pourquoi il est recommandé de demander un devis détaillé avant toute commande.",
  },
  {
    q: "La TVA s'applique-t-elle sur une traduction assermentée ?",
    a: "Cela dépend du statut du prestataire. Les traducteurs en auto-entreprise sous le seuil de franchise de TVA en sont exonérés. Les agences de traduction appliquent généralement la TVA au taux normal de 20%. Vérifiez si le devis est HT ou TTC.",
  },
  {
    q: "Un délai express augmente-t-il le tarif ?",
    a: "Oui, en général. Un service express (24-48h) mobilise un traducteur en priorité, ce qui se répercute sur le devis. Pour l'éviter, anticipez vos démarches dès que possible.",
  },
  {
    q: "Les langues rares coûtent-elles plus cher ?",
    a: "Oui. Les traductions impliquant des langues peu courantes (japonais, coréen, arabe, langues africaines…) sont généralement plus chères que les langues courantes (anglais, espagnol, allemand), en raison de la plus faible disponibilité des traducteurs assermentés.",
  },
];

const sommaire = [
  {
    id: "ce-qui-fait-varier-le-devis-selon-le-document",
    label: "Ce qui fait varier le devis selon le document",
  },
  { id: "facteurs-qui-influencent-le-prix", label: "Facteurs qui influencent le prix" },
  { id: "que-doit-contenir-un-bon-devis", label: "Que doit contenir un bon devis ?" },
  { id: "que-nous-envoyer-pour-un-prix-exact", label: "Que nous envoyer pour un prix exact ?" },
  { id: "comment-reduire-le-cout", label: "Comment réduire le coût ?" },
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
        title={<>Prix d&apos;une traduction assermentée : de quoi dépend le devis ?</>}
        meta="Mis à jour le 11 décembre 2026 · 6 min de lecture"
      />

      <div className="wrap article py-12 lg:py-20">
        <ArticleToc items={sommaire} />
        <div className="article-body">
          <p className="lead">
            En France, le <strong>prix d&apos;une traduction assermentée</strong>{" "}est libre : il
            n&apos;existe pas de tarif officiel. Il dépend de quatre critères : la{" "}
            <strong>langue</strong>, la <strong>longueur</strong>{" "}du document, sa{" "}
            <strong>complexité</strong>{" "}et le <strong>délai</strong>. C&apos;est pourquoi nous
            travaillons uniquement sur devis, à partir du document réel. Voici ce qui fait varier ce
            devis et comment en comparer plusieurs.
          </p>

          <h2 id="ce-qui-fait-varier-le-devis-selon-le-document">
            Ce qui fait varier le devis selon le document
          </h2>
          <div className="tbl my-8!">
            <table>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Ce qui compte dans le devis</th>
                  <th>Délai standard</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Acte de naissance",
                    "Extrait ou copie intégrale, mentions marginales",
                    "2-3 jours",
                  ],
                  [
                    "Acte de mariage",
                    "Extrait ou copie intégrale, mentions marginales",
                    "2-3 jours",
                  ],
                  ["Permis de conduire", "Recto et verso, format du permis", "1-2 jours"],
                  [
                    "Diplôme / Relevé de notes",
                    "Nombre de pages, densité des tableaux de notes",
                    "2-3 jours",
                  ],
                  ["Casier judiciaire", "Vierge ou avec mentions, tampons au verso", "2-3 jours"],
                  ["Contrat", "Nombre de mots, technicité, annexes", "3-5 jours"],
                  ["Acte notarié", "Nombre de mots, vocabulaire juridique, annexes", "3-5 jours"],
                  [
                    "Statuts de société",
                    "Nombre de mots, version complète ou extrait",
                    "3-5 jours",
                  ],
                  [
                    "Langue rare (japonais, coréen…)",
                    "Nombre de traducteurs assermentés disponibles",
                    "Selon disponibilité",
                  ],
                ].map(([doc, critere, delai]) => (
                  <tr key={doc}>
                    <td className="font-medium text-ink">{doc}</td>
                    <td>{critere}</td>
                    <td>{delai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="txt">
            Délais indicatifs pour les langues courantes (anglais, espagnol, allemand, italien).{" "}
            <Link href="/devis">Demander un devis gratuit →</Link>
          </p>

          <h2 id="facteurs-qui-influencent-le-prix">Facteurs qui influencent le prix</h2>

          <h3>La paire de langues</h3>
          <p>
            Les traductions depuis ou vers des langues courantes (anglais, espagnol, allemand) sont
            généralement moins chères que les langues rares (japonais, coréen, arabe). L&apos;offre
            de traducteurs assermentés pour les langues rares étant limitée, les délais peuvent
            aussi être plus longs.
          </p>

          <h3>Le volume du document</h3>
          <p>
            Les documents courts (1-2 pages) comme les actes d&apos;état civil sont souvent facturés
            au forfait. Pour les documents longs (contrats, statuts), la facturation se fait à la
            page ou au mot. Vérifiez toujours l&apos;unité utilisée : une page dense contient bien
            plus de texte qu&apos;une page aérée.
          </p>

          <h3>L&apos;urgence</h3>
          <p>
            Un service express (24-48h) coûte plus cher qu&apos;un délai standard. Anticipez vos
            besoins : la plupart des dossiers n&apos;ont pas besoin d&apos;une livraison le
            lendemain.
          </p>

          <h3>La complexité juridique</h3>
          <p>
            Un contrat d&apos;acquisition ou un brevet technique nécessite plus de temps qu&apos;un
            acte de naissance. La densité du vocabulaire juridique et la longueur des phrases
            impactent directement le prix.
          </p>

          <h2 id="que-doit-contenir-un-bon-devis">Que doit contenir un bon devis ?</h2>
          <ul className="space-y-3">
            <li>
              <strong>Un prix total ferme</strong>, avec la mention HT ou TTC.
            </li>
            <li>
              <strong>Ce qui est inclus :</strong>{" "}traduction, cachet et signature du traducteur,
              version PDF.
            </li>
            <li>
              <strong>Les frais à part :</strong>{" "}envoi postal, exemplaires papier supplémentaires,
              apostille.
            </li>
            <li>
              <strong>Le délai de livraison</strong>, en jours ouvrables.
            </li>
            <li>
              <strong>La Cour d&apos;appel</strong>{" "}où le traducteur est inscrit.
            </li>
          </ul>

          <h2 id="que-nous-envoyer-pour-un-prix-exact">Que nous envoyer pour un prix exact ?</h2>
          <p>
            Un scan ou une photo lisible de toutes les pages, verso compris, la langue souhaitée,
            l&apos;administration destinataire et votre date limite. Avec ces éléments, le prix est
            fixé avant la commande.
          </p>

          <h2 id="comment-reduire-le-cout">Comment réduire le coût ?</h2>
          <p>Trois réflexes pour optimiser le coût de vos traductions assermentées :</p>
          <ul className="space-y-3">
            <li>
              <strong>Anticipez :</strong>{" "}évitez le traitement express en commandant dès que vous
              connaissez votre délai.
            </li>
            <li>
              <strong>Regroupez vos documents :</strong>{" "}un seul devis pour tout le dossier revient
              souvent moins cher que plusieurs commandes séparées.
            </li>
            <li>
              <strong>Demandez un devis écrit :</strong>{" "}prix tout compris (traduction + cachet +
              envoi postal si besoin) pour éviter les surprises.
            </li>
          </ul>

          <div className="my-12! border-t border-line-2 pt-6">
            <p className="note mb-3">À lire aussi</p>
            <ul className="space-y-3">
              <li>
                <Link href="/tarifs">Comment nous établissons votre devis</Link>
              </li>
              <li>
                <Link href="/traduction-assermentee">Notre service de traduction assermentée</Link>
              </li>
              <li>
                <Link href="/blog/difference-traduction-assermentee-certifiee">
                  Traduction assermentée ou certifiée : quelle différence ?
                </Link>
              </li>
            </ul>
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

          <BlogCTA />
        </div>
      </div>
    </article>
  );
}
