import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { Check } from "lucide-react";
import { ArticleHeader } from "@/components/ArticleHeader";
import { ArticleToc } from "@/components/ArticleToc";

export const metadata: Metadata = {
  title: "Liste des traducteurs assermentés par cour d'appel",
  description:
    "Trouver un traducteur assermenté : les 36 cours d'appel et leurs départements, où consulter les listes officielles et comment vérifier une inscription.",
  alternates: {
    canonical:
      "https://www.agence-traduction-juridique.fr/blog/traducteur-assermente-cour-appel-liste",
  },
};

const coursDappel = [
  { ville: "Agen", ressort: "Gers, Lot, Lot-et-Garonne" },
  {
    ville: "Aix-en-Provence",
    ressort: "Alpes-de-Haute-Provence, Alpes-Maritimes, Bouches-du-Rhône, Var",
  },
  { ville: "Amiens", ressort: "Aisne, Oise, Somme" },
  { ville: "Angers", ressort: "Maine-et-Loire, Mayenne, Sarthe" },
  { ville: "Basse-Terre", ressort: "Guadeloupe, Saint-Barthélemy, Saint-Martin" },
  { ville: "Bastia", ressort: "Corse-du-Sud, Haute-Corse" },
  { ville: "Besançon", ressort: "Doubs, Haute-Saône, Jura, Territoire de Belfort" },
  { ville: "Bordeaux", ressort: "Charente, Dordogne, Gironde" },
  { ville: "Bourges", ressort: "Cher, Indre, Nièvre" },
  { ville: "Caen", ressort: "Calvados, Manche, Orne" },
  { ville: "Cayenne", ressort: "Guyane" },
  { ville: "Chambéry", ressort: "Haute-Savoie, Savoie" },
  { ville: "Colmar", ressort: "Bas-Rhin, Haut-Rhin" },
  { ville: "Dijon", ressort: "Côte-d'Or, Haute-Marne, Saône-et-Loire" },
  { ville: "Douai", ressort: "Nord, Pas-de-Calais" },
  { ville: "Fort-de-France", ressort: "Martinique" },
  { ville: "Grenoble", ressort: "Drôme, Hautes-Alpes, Isère" },
  { ville: "Limoges", ressort: "Corrèze, Creuse, Haute-Vienne" },
  { ville: "Lyon", ressort: "Ain, Loire, Rhône et métropole de Lyon" },
  { ville: "Metz", ressort: "Moselle" },
  { ville: "Montpellier", ressort: "Aude, Aveyron, Hérault, Pyrénées-Orientales" },
  { ville: "Nancy", ressort: "Meurthe-et-Moselle, Meuse, Vosges" },
  { ville: "Nîmes", ressort: "Ardèche, Gard, Lozère, Vaucluse" },
  { ville: "Nouméa", ressort: "Nouvelle-Calédonie, Wallis-et-Futuna" },
  { ville: "Orléans", ressort: "Indre-et-Loire, Loir-et-Cher, Loiret" },
  { ville: "Papeete", ressort: "Polynésie française" },
  {
    ville: "Paris",
    ressort: "Paris, Essonne, Seine-et-Marne, Seine-Saint-Denis, Val-de-Marne, Yonne",
  },
  { ville: "Pau", ressort: "Hautes-Pyrénées, Landes, Pyrénées-Atlantiques" },
  { ville: "Poitiers", ressort: "Charente-Maritime, Deux-Sèvres, Vendée, Vienne" },
  { ville: "Reims", ressort: "Ardennes, Aube, Marne" },
  {
    ville: "Rennes",
    ressort: "Côtes-d'Armor, Finistère, Ille-et-Vilaine, Loire-Atlantique, Morbihan",
  },
  { ville: "Riom", ressort: "Allier, Cantal, Haute-Loire, Puy-de-Dôme" },
  { ville: "Rouen", ressort: "Eure, Seine-Maritime" },
  { ville: "Saint-Denis (La Réunion)", ressort: "La Réunion, Mayotte" },
  { ville: "Toulouse", ressort: "Ariège, Haute-Garonne, Tarn, Tarn-et-Garonne" },
  { ville: "Versailles", ressort: "Eure-et-Loir, Hauts-de-Seine, Val-d'Oise, Yvelines" },
];

const faqItems = [
  {
    q: "Un traducteur assermenté à Paris peut-il traduire pour une autre ville ?",
    a: "Oui. L'inscription auprès d'une Cour d'appel n'est pas territorialement restrictive : la traduction assermentée est valable sur l'ensemble du territoire français, quelle que soit la Cour d'appel d'inscription du traducteur.",
  },
  {
    q: "Peut-on utiliser un traducteur non inscrit sur une liste officielle ?",
    a: "Non, si vous avez besoin d'une traduction à valeur légale (préfecture, tribunal, OFPRA, consulat). Seuls les traducteurs inscrits auprès d'une Cour d'appel peuvent produire des traductions assermentées reconnues par les administrations françaises.",
  },
  {
    q: "Quelle différence entre un traducteur inscrit à la Cour d'appel et à la Cour de cassation ?",
    a: "Les deux listes donnent le même statut juridique. La liste nationale (Cour de cassation) regroupe les traducteurs ayant au moins 5 ans d'inscription sur une liste de Cour d'appel. Les deux types de traducteurs produisent des traductions à valeur légale identique.",
  },
  {
    q: "Comment contacter la Cour d'appel pour vérifier un traducteur ?",
    a: "Vous pouvez contacter le greffe de la Cour d'appel du ressort du traducteur par téléphone ou par courrier. Demandez la liste des experts judiciaires dans la rubrique 'Traducteur-interprète'. La plupart des Cours d'appel publient également leur liste en ligne sur leur site officiel.",
  },
  {
    q: "Combien de temps prend l'obtention du statut de traducteur assermenté ?",
    a: "La procédure prend généralement 6 à 18 mois : dépôt du dossier auprès de la Cour d'appel, étude par la commission des experts, prestation de serment. L'inscription initiale vaut pour une période probatoire de 3 ans, puis la réinscription se fait par périodes de 5 ans.",
  },
];

const sommaire = [
  { id: "est-ce-un-traducteur-assermente", label: "Qu'est-ce qu'un traducteur assermenté ?" },
  {
    id: "liste-nationale-vs-listes-des-cours-appel",
    label: "Liste nationale vs listes des Cours d'appel",
  },
  {
    id: "les-36-cours-appel-et-leurs-departements",
    label: "Les 36 Cours d'appel et leurs départements",
  },
  { id: "ou-trouver-les-listes-officielles", label: "Où trouver les listes officielles ?" },
  {
    id: "comment-verifier-concretement-le-statut-un-traducteur",
    label: "Comment vérifier concrètement le statut d'un traducteur ?",
  },
  {
    id: "5-criteres-pour-bien-choisir-son-traducteur-assermente",
    label: "5 critères pour bien choisir son traducteur assermenté",
  },
  {
    id: "traducteur-freelance-ou-agence-specialisee-que-choisir",
    label: "Traducteur freelance ou agence spécialisée : que choisir ?",
  },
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
        title={<>Liste des traducteurs assermentés : Cour d&apos;appel et démarches</>}
        meta="Mis à jour le 11 décembre 2026 · 9 min de lecture"
      />

      <div className="wrap article py-12 lg:py-20">
        <ArticleToc items={sommaire} />
        <div className="article-body">
          <p className="lead">
            Pour qu&apos;une traduction ait <strong>valeur légale en France</strong>, elle doit être
            réalisée par un <strong>traducteur assermenté</strong>{" "}— c&apos;est-à-dire inscrit sur
            la liste des experts judiciaires d&apos;une Cour d&apos;appel. Mais comment trouver ces
            listes, comment vérifier le statut d&apos;un traducteur, et quelle Cour d&apos;appel est
            compétente pour votre dossier ? Ce guide répond à toutes vos questions.
          </p>

          <h2 id="est-ce-un-traducteur-assermente">
            Qu&apos;est-ce qu&apos;un traducteur assermenté ?
          </h2>
          <p>
            Un traducteur assermenté (ou <strong>traducteur expert judiciaire</strong>) est un
            professionnel qui a prêté serment devant une Cour d&apos;appel. Ce serment l&apos;engage
            à traduire fidèlement et honnêtement, sans rien omettre ni ajouter. Après inscription,
            il appose son <strong>cachet officiel et sa signature manuscrite</strong>{" "}sur chaque
            traduction, ce qui leur confère une valeur légale reconnue par les administrations
            françaises et étrangères.
          </p>
          <p>
            Cette certification est obligatoire pour de nombreuses démarches :{" "}
            <strong>
              naturalisation, titre de séjour, mariage binational, reconnaissance de diplôme,
              procédures judiciaires, dossier OFPRA
            </strong>
            . Sans cachet assermenté, les préfectures et consulats refusent systématiquement les
            documents traduits.
          </p>

          <h2 id="liste-nationale-vs-listes-des-cours-appel">
            Liste nationale vs listes des Cours d&apos;appel
          </h2>
          <p>
            Il existe <strong>deux niveaux de listes officielles</strong>{" "}en France :
          </p>
          <div className="my-8! grid gap-4 sm:grid-cols-2">
            <div className="panel p-5!">
              <p className="h3 mb-1 font-heading text-ink">Liste nationale — Cour de cassation</p>
              <p className="txt">
                Réservée aux traducteurs ayant au moins <strong>5 ans d&apos;inscription</strong>{" "}
                sur une liste de Cour d&apos;appel. Plus sélective, elle regroupe les experts les
                plus expérimentés.
              </p>
            </div>
            <div className="panel p-5!">
              <p className="h3 mb-1 font-heading text-ink">Listes locales — Cours d&apos;appel</p>
              <p className="txt">
                Gérées par chacune des 36 Cours d&apos;appel françaises. Elles regroupent
                l&apos;essentiel des traducteurs assermentés actifs. L&apos;inscription initiale
                vaut pour 3 ans, puis la réinscription se fait par périodes de 5 ans.
              </p>
            </div>
          </div>
          <p>
            <strong>Les deux statuts donnent exactement la même valeur légale</strong>{" "}à la
            traduction. Une traduction signée par un traducteur inscrit à la Cour d&apos;appel de
            Bordeaux est tout aussi valable que celle d&apos;un expert de la liste nationale.
          </p>

          <h2 id="les-36-cours-appel-et-leurs-departements">
            Les 36 Cours d&apos;appel et leurs départements
          </h2>
          <p>
            Chaque Cour d&apos;appel couvre un ressort géographique précis. La liste à consulter
            dépend de la Cour d&apos;appel où est inscrit le traducteur, pas de votre lieu de
            résidence. Attention, le siège n&apos;est pas toujours la plus grande ville : Nantes
            dépend de Rennes, Strasbourg de Colmar, Lille de Douai et Nice d&apos;Aix-en-Provence.
          </p>
          <div className="tbl my-8!">
            <table>
              <thead>
                <tr>
                  <th>Cour d&apos;appel</th>
                  <th>Départements et territoires du ressort</th>
                </tr>
              </thead>
              <tbody>
                {coursDappel.map((court) => (
                  <tr key={court.ville}>
                    <td className="font-medium text-ink">{court.ville}</td>
                    <td>{court.ressort}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 id="ou-trouver-les-listes-officielles">Où trouver les listes officielles ?</h2>
          <ul className="space-y-3">
            {[
              {
                title: "Site de la Cour de cassation",
                desc: "La liste nationale est consultable en ligne. Elle classe les traducteurs par langue et par Cour d'appel de rattachement — point d'entrée idéal pour une recherche rapide.",
              },
              {
                title: "Sites des Cours d'appel",
                desc: "Chaque Cour d'appel publie sa liste locale. Cherchez la rubrique « Experts judiciaires » ou « Traducteurs-interprètes » sur le site de la juridiction concernée.",
              },
              {
                title: "Greffe de la Cour d'appel",
                desc: "Si la liste n'est pas disponible en ligne, contactez directement le greffe par téléphone ou courrier pour demander la liste des experts judiciaires.",
              },
              {
                title: "Agences de traduction spécialisées",
                desc: "Elles travaillent exclusivement avec des traducteurs assermentés vérifiés et peuvent vous éviter toutes ces démarches — c'est l'option la plus rapide.",
              },
            ].map((item) => (
              <li key={item.title} className="check">
                <Check aria-hidden />
                <span>
                  <strong>{item.title}</strong>{" "}— {item.desc}
                </span>
              </li>
            ))}
          </ul>

          <h2 id="comment-verifier-concretement-le-statut-un-traducteur">
            Comment vérifier concrètement le statut d&apos;un traducteur ?
          </h2>
          <p>Trois vérifications suffisent avant de confier vos documents :</p>
          <ol className="space-y-3">
            {[
              "Demandez-lui son numéro d'inscription et le nom de la Cour d'appel à laquelle il est rattaché.",
              "Vérifiez son inscription directement sur la liste publiée par cette Cour d'appel (en ligne ou auprès du greffe).",
              "Assurez-vous que la traduction finale porte bien son cachet officiel, sa signature manuscrite et la mention de son serment.",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="w-5 shrink-0 font-heading text-stamp">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="aside my-8!">
            <p>
              <strong>Attention aux arnaques :</strong>{" "}certains traducteurs se déclarent «
              officiels » ou « certifiés » sans être inscrits sur aucune liste. Un traducteur
              assermenté légitime fournit sans hésiter son numéro d&apos;inscription et sa Cour
              d&apos;appel de rattachement.
            </p>
          </div>

          <h2 id="5-criteres-pour-bien-choisir-son-traducteur-assermente">
            5 critères pour bien choisir son traducteur assermenté
          </h2>
          <ul className="space-y-3">
            {[
              {
                title: "L'inscription officielle",
                desc: "Vérifiable sur la liste de la Cour d'appel concernée — critère non négociable pour toute traduction à valeur légale.",
              },
              {
                title: "La spécialisation documentaire",
                desc: "Privilégiez un traducteur habitué à votre type de document (acte d'état civil, jugement, diplôme…). Le vocabulaire juridique varie fortement selon les domaines.",
              },
              {
                title: "La paire de langues",
                desc: "Assurez-vous que la combinaison langue source / langue cible correspond à la spécialité déclarée du traducteur.",
              },
              {
                title: "Les délais et le prix",
                desc: "Demandez un devis écrit précisant le délai de livraison et le prix tout compris (traduction + cachet + envoi postal si nécessaire).",
              },
              {
                title: "La confidentialité",
                desc: "Vos documents sont souvent sensibles. Vérifiez que le traducteur ou l'agence s'engage formellement à ne pas les conserver après livraison.",
              },
            ].map((item) => (
              <li key={item.title} className="check">
                <Check aria-hidden />
                <span>
                  <strong>{item.title}</strong>{" "}— {item.desc}
                </span>
              </li>
            ))}
          </ul>

          <h2 id="traducteur-freelance-ou-agence-specialisee-que-choisir">
            Traducteur freelance ou agence spécialisée : que choisir ?
          </h2>
          <div className="tbl my-8!">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Traducteur freelance</th>
                  <th>Agence spécialisée</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "Disponibilité",
                    "Variable selon le planning",
                    "Réseau de traducteurs, disponibilité permanente",
                  ],
                  [
                    "Langues couvertes",
                    "1 à 3 langues en général",
                    "30+ langues avec traducteurs dédiés",
                  ],
                  ["Délais urgents", "Souvent limités", "Service express 24h–48h structuré"],
                  [
                    "Contrôle qualité",
                    "À la discrétion du traducteur",
                    "Révision systématique incluse",
                  ],
                  ["Interlocuteur", "Le traducteur directement", "Chef de projet dédié"],
                  [
                    "Prix",
                    "Sur devis, variable selon le traducteur",
                    "Sur devis, adapté au volume",
                  ],
                ].map(([critere, freelance, agence]) => (
                  <tr key={critere}>
                    <td className="font-medium text-ink">{critere}</td>
                    <td>{freelance}</td>
                    <td>{agence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Pour un document ponctuel dans une langue courante, un freelance assermenté peut
            convenir. Pour des volumes réguliers, des langues rares ou des délais contraints, une
            agence spécialisée est généralement plus fiable et plus réactive.
          </p>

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
                <Link href="/blog/traducteur-assermente-comment-devenir">
                  Comment devenir traducteur assermenté en France ?
                </Link>
              </li>
              <li>
                <Link href="/blog/prix-traduction-assermentee">
                  Prix d&apos;une traduction assermentée : de quoi dépend le devis
                </Link>
              </li>
              <li>
                <Link href="/traduction-assermentee">Notre service de traduction assermentée</Link>
              </li>
            </ul>
          </div>

          <BlogCTA />
        </div>
      </div>
    </article>
  );
}
