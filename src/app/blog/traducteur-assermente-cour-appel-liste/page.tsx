import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Liste des traducteurs assermentés par cour d'appel",
  description:
    "Trouver un traducteur assermenté : les 36 cours d'appel et leurs départements, où consulter les listes officielles et comment vérifier une inscription.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/blog/traducteur-assermente-cour-appel-liste",
  },
};

const coursDappel = [
  { ville: "Agen", ressort: "Gers, Lot, Lot-et-Garonne" },
  { ville: "Aix-en-Provence", ressort: "Alpes-de-Haute-Provence, Alpes-Maritimes, Bouches-du-Rhône, Var" },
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
  { ville: "Paris", ressort: "Paris, Essonne, Seine-et-Marne, Seine-Saint-Denis, Val-de-Marne, Yonne" },
  { ville: "Pau", ressort: "Hautes-Pyrénées, Landes, Pyrénées-Atlantiques" },
  { ville: "Poitiers", ressort: "Charente-Maritime, Deux-Sèvres, Vendée, Vienne" },
  { ville: "Reims", ressort: "Ardennes, Aube, Marne" },
  { ville: "Rennes", ressort: "Côtes-d'Armor, Finistère, Ille-et-Vilaine, Loire-Atlantique, Morbihan" },
  { ville: "Riom", ressort: "Allier, Cantal, Haute-Loire, Puy-de-Dôme" },
  { ville: "Rouen", ressort: "Eure, Seine-Maritime" },
  { ville: "Saint-Denis (La Réunion)", ressort: "La Réunion, Mayotte" },
  { ville: "Toulouse", ressort: "Ariège, Haute-Garonne, Tarn, Tarn-et-Garonne" },
  { ville: "Versailles", ressort: "Eure-et-Loir, Hauts-de-Seine, Val-d'Oise, Yvelines" },
];

const faqItems = [
  {
    q: "Un traducteur assermenté à Paris peut-il traduire pour une autre ville ?",
    a: "Oui. L'inscription auprès d'une Cour d'appel n'est pas territorialement restrictive : la traduction assermentée est valable sur l'ensemble du territoire français, quelle que soit la Cour d'appel d'inscription du traducteur.",
  },
  {
    q: "Peut-on utiliser un traducteur non inscrit sur une liste officielle ?",
    a: "Non, si vous avez besoin d'une traduction à valeur légale (préfecture, tribunal, OFPRA, consulat). Seuls les traducteurs inscrits auprès d'une Cour d'appel peuvent produire des traductions assermentées reconnues par les administrations françaises.",
  },
  {
    q: "Quelle différence entre un traducteur inscrit à la Cour d'appel et à la Cour de cassation ?",
    a: "Les deux listes donnent le même statut juridique. La liste nationale (Cour de cassation) regroupe les traducteurs ayant au moins 5 ans d'inscription sur une liste de Cour d'appel. Les deux types de traducteurs produisent des traductions à valeur légale identique.",
  },
  {
    q: "Comment contacter la Cour d'appel pour vérifier un traducteur ?",
    a: "Vous pouvez contacter le greffe de la Cour d'appel du ressort du traducteur par téléphone ou par courrier. Demandez la liste des experts judiciaires dans la rubrique 'Traducteur-interprète'. La plupart des Cours d'appel publient également leur liste en ligne sur leur site officiel.",
  },
  {
    q: "Combien de temps prend l'obtention du statut de traducteur assermenté ?",
    a: "La procédure prend généralement 6 à 18 mois : dépôt du dossier auprès de la Cour d'appel, étude par la commission des experts, prestation de serment. L'inscription initiale vaut pour une période probatoire de 3 ans, puis la réinscription se fait par périodes de 5 ans.",
  },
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

      <section className="bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-navy-300 hover:text-gold-400 text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Retour au blog
          </Link>
          <span className="px-3 py-1 bg-gold-500/10 text-gold-300 text-xs font-semibold rounded-full">Guide</span>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mt-4 leading-tight">
            Liste des traducteurs assermentés : Cour d&apos;appel et démarches
          </h1>
          <p className="text-navy-300 text-sm mt-4">Mis à jour le 11 décembre 2026 · 9 min de lecture</p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-navy max-w-none">
          <p className="text-lg text-navy-600 leading-relaxed">
            Pour qu&apos;une traduction ait <strong>valeur légale en France</strong>, elle doit être réalisée par un <strong>traducteur assermenté</strong>{" "}— c&apos;est-à-dire inscrit sur la liste des experts judiciaires d&apos;une Cour d&apos;appel. Mais comment trouver ces listes, comment vérifier le statut d&apos;un traducteur, et quelle Cour d&apos;appel est compétente pour votre dossier ? Ce guide répond à toutes vos questions.
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Qu&apos;est-ce qu&apos;un traducteur assermenté ?</h2>
          <p className="text-navy-600 leading-relaxed">
            Un traducteur assermenté (ou <strong>traducteur expert judiciaire</strong>) est un professionnel qui a prêté serment devant une Cour d&apos;appel. Ce serment l&apos;engage à traduire fidèlement et honnêtement, sans rien omettre ni ajouter. Après inscription, il appose son <strong>cachet officiel et sa signature manuscrite</strong> sur chaque traduction, ce qui leur confère une valeur légale reconnue par les administrations françaises et étrangères.
          </p>
          <p className="text-navy-600 leading-relaxed">
            Cette certification est obligatoire pour de nombreuses démarches : <strong>naturalisation, titre de séjour, mariage binational, reconnaissance de diplôme, procédures judiciaires, dossier OFPRA</strong>. Sans cachet assermenté, les préfectures et consulats refusent systématiquement les documents traduits.
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Liste nationale vs listes des Cours d&apos;appel</h2>
          <p className="text-navy-600 leading-relaxed">
            Il existe <strong>deux niveaux de listes officielles</strong> en France :
          </p>
          <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
            <div className="bg-navy-50 rounded-xl p-5 border border-navy-100">
              <p className="font-heading font-bold text-navy-900 mb-2">Liste nationale — Cour de cassation</p>
              <p className="text-navy-600 text-sm leading-relaxed">Réservée aux traducteurs ayant au moins <strong>5 ans d&apos;inscription</strong>{" "}sur une liste de Cour d&apos;appel. Plus sélective, elle regroupe les experts les plus expérimentés.</p>
            </div>
            <div className="bg-gold-50 rounded-xl p-5 border border-gold-100">
              <p className="font-heading font-bold text-navy-900 mb-2">Listes locales — Cours d&apos;appel</p>
              <p className="text-navy-600 text-sm leading-relaxed">Gérées par chacune des 36 Cours d&apos;appel françaises. Elles regroupent l&apos;essentiel des traducteurs assermentés actifs. L&apos;inscription initiale vaut pour 3 ans, puis la réinscription se fait par périodes de 5 ans.</p>
            </div>
          </div>
          <p className="text-navy-600 leading-relaxed">
            <strong>Les deux statuts donnent exactement la même valeur légale</strong>{" "}à la traduction. Une traduction signée par un traducteur inscrit à la Cour d&apos;appel de Bordeaux est tout aussi valable que celle d&apos;un expert de la liste nationale.
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Les 36 Cours d&apos;appel et leurs départements</h2>
          <p className="text-navy-600 leading-relaxed">
            Chaque Cour d&apos;appel couvre un ressort géographique précis. La liste à consulter dépend de la Cour d&apos;appel où est inscrit le traducteur, pas de votre lieu de résidence. Attention, le siège n&apos;est pas toujours la plus grande ville : Nantes dépend de Rennes, Strasbourg de Colmar, Lille de Douai et Nice d&apos;Aix-en-Provence.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-xl border border-navy-100 shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy-800 text-white">
                  <th className="text-left px-4 py-3 font-semibold rounded-tl-xl">Cour d&apos;appel</th>
                  <th className="text-left px-4 py-3 font-semibold rounded-tr-xl">Départements et territoires du ressort</th>
                </tr>
              </thead>
              <tbody>
                {coursDappel.map((court, i) => (
                  <tr key={court.ville} className={i % 2 === 0 ? "bg-white" : "bg-navy-50/60"}>
                    <td className="px-4 py-3 font-semibold text-navy-900 whitespace-nowrap">{court.ville}</td>
                    <td className="px-4 py-3 text-navy-600 text-xs leading-relaxed">{court.ressort}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Où trouver les listes officielles ?</h2>
          <ul className="space-y-4">
            {[
              { title: "Site de la Cour de cassation", desc: "La liste nationale est consultable en ligne. Elle classe les traducteurs par langue et par Cour d'appel de rattachement — point d'entrée idéal pour une recherche rapide." },
              { title: "Sites des Cours d'appel", desc: "Chaque Cour d'appel publie sa liste locale. Cherchez la rubrique « Experts judiciaires » ou « Traducteurs-interprètes » sur le site de la juridiction concernée." },
              { title: "Greffe de la Cour d'appel", desc: "Si la liste n'est pas disponible en ligne, contactez directement le greffe par téléphone ou courrier pour demander la liste des experts judiciaires." },
              { title: "Agences de traduction spécialisées", desc: "Elles travaillent exclusivement avec des traducteurs assermentés vérifiés et peuvent vous éviter toutes ces démarches — c'est l'option la plus rapide." },
            ].map((item) => (
              <li key={item.title} className="flex items-start gap-3 text-navy-600 list-none">
                <CheckCircle className="w-5 h-5 text-gold-500 mt-0.5 shrink-0" />
                <span><strong className="text-navy-800">{item.title}</strong> — {item.desc}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Comment vérifier concrètement le statut d&apos;un traducteur ?</h2>
          <p className="text-navy-600 leading-relaxed">Trois vérifications suffisent avant de confier vos documents :</p>
          <ol className="space-y-4 list-none pl-0">
            {[
              "Demandez-lui son numéro d'inscription et le nom de la Cour d'appel à laquelle il est rattaché.",
              "Vérifiez son inscription directement sur la liste publiée par cette Cour d'appel (en ligne ou auprès du greffe).",
              "Assurez-vous que la traduction finale porte bien son cachet officiel, sa signature manuscrite et la mention de son serment.",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-navy-600">
                <span className="w-7 h-7 rounded-full bg-navy-800 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="not-prose bg-amber-50 border border-amber-200 rounded-xl p-5 my-8 flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-amber-800 text-sm leading-relaxed"><strong>Attention aux arnaques :</strong>{" "}certains traducteurs se déclarent « officiels » ou « certifiés » sans être inscrits sur aucune liste. Un traducteur assermenté légitime fournit sans hésiter son numéro d&apos;inscription et sa Cour d&apos;appel de rattachement.</p>
          </div>

          <h2 className="text-2xl font-heading font-bold text-navy-900">5 critères pour bien choisir son traducteur assermenté</h2>
          <ul className="space-y-4">
            {[
              { title: "L'inscription officielle", desc: "Vérifiable sur la liste de la Cour d'appel concernée — critère non négociable pour toute traduction à valeur légale." },
              { title: "La spécialisation documentaire", desc: "Privilégiez un traducteur habitué à votre type de document (acte d'état civil, jugement, diplôme…). Le vocabulaire juridique varie fortement selon les domaines." },
              { title: "La paire de langues", desc: "Assurez-vous que la combinaison langue source / langue cible correspond à la spécialité déclarée du traducteur." },
              { title: "Les délais et le prix", desc: "Demandez un devis écrit précisant le délai de livraison et le prix tout compris (traduction + cachet + envoi postal si nécessaire)." },
              { title: "La confidentialité", desc: "Vos documents sont souvent sensibles. Vérifiez que le traducteur ou l'agence s'engage formellement à ne pas les conserver après livraison." },
            ].map((item) => (
              <li key={item.title} className="flex items-start gap-3 text-navy-600 list-none">
                <CheckCircle className="w-5 h-5 text-gold-500 mt-0.5 shrink-0" />
                <span><strong className="text-navy-800">{item.title}</strong> — {item.desc}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Traducteur freelance ou agence spécialisée : que choisir ?</h2>
          <div className="not-prose overflow-x-auto my-6 rounded-xl border border-navy-100 shadow-sm">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-navy-800 text-white">
                  <th className="text-left px-4 py-3 font-semibold rounded-tl-xl">Critère</th>
                  <th className="text-left px-4 py-3 font-semibold">Traducteur freelance</th>
                  <th className="text-left px-4 py-3 font-semibold rounded-tr-xl">Agence spécialisée</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Disponibilité", "Variable selon le planning", "Réseau de traducteurs, disponibilité permanente"],
                  ["Langues couvertes", "1 à 3 langues en général", "30+ langues avec traducteurs dédiés"],
                  ["Délais urgents", "Souvent limités", "Service express 24h–48h structuré"],
                  ["Contrôle qualité", "À la discrétion du traducteur", "Révision systématique incluse"],
                  ["Interlocuteur", "Le traducteur directement", "Chef de projet dédié"],
                  ["Prix", "Sur devis, variable selon le traducteur", "Sur devis, adapté au volume"],
                ].map(([critere, freelance, agence], i) => (
                  <tr key={critere} className={i % 2 === 0 ? "bg-white" : "bg-navy-50/60"}>
                    <td className="px-4 py-3 font-semibold text-navy-900">{critere}</td>
                    <td className="px-4 py-3 text-navy-600">{freelance}</td>
                    <td className="px-4 py-3 text-navy-600">{agence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-navy-600 leading-relaxed">
            Pour un document ponctuel dans une langue courante, un freelance assermenté peut convenir. Pour des volumes réguliers, des langues rares ou des délais contraints, une agence spécialisée est généralement plus fiable et plus réactive.
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Questions fréquentes</h2>
          <div className="space-y-6">
            {faqItems.map((item) => (
              <div key={item.q} className="border-b border-navy-100 pb-6 last:border-0">
                <p className="font-heading font-bold text-navy-900 mb-2">{item.q}</p>
                <p className="text-navy-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="not-prose bg-navy-50 border border-navy-100 rounded-xl p-6 my-8">
            <p className="text-xs font-semibold text-navy-400 uppercase tracking-wide mb-3">À lire aussi</p>
            <ul className="space-y-2">
              <li><Link href="/blog/traducteur-assermente-comment-devenir" className="text-gold-600 hover:text-gold-700 font-medium text-sm hover:underline">Comment devenir traducteur assermenté en France ? →</Link></li>
              <li><Link href="/blog/prix-traduction-assermentee" className="text-gold-600 hover:text-gold-700 font-medium text-sm hover:underline">Prix d&apos;une traduction assermentée : de quoi dépend le devis →</Link></li>
              <li><Link href="/traduction-assermentee" className="text-gold-600 hover:text-gold-700 font-medium text-sm hover:underline">Notre service de traduction assermentée →</Link></li>
            </ul>
          </div>

          <BlogCTA />
        </div>
      </section>
    </article>
  );
}
