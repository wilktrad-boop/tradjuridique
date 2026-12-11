import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";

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
    q: "L'apostille remplace-t-elle la traduction assermentée ?",
    a: "Non. L'apostille authentifie la signature et le sceau du document original, mais ne le traduit pas. Si le pays de destination ne parle pas la langue du document, une traduction assermentée reste nécessaire en complément.",
  },
  {
    q: "Combien coûte une apostille en France ?",
    a: "Pour un particulier, la redevance officielle est de 10 € HT par acte en délai normal et de 20 € HT en délai rapide, jusqu'à 3 actes. À partir du 4e acte, elle passe à 5 € HT et 10 € HT. Des frais de réexpédition, plafonnés à 5 € HT, peuvent s'ajouter.",
  },
  {
    q: "Quel est le délai pour obtenir une apostille en France ?",
    a: "Le délai normal est de 3 jours ouvrés et le délai rapide de 24 heures. Le délai normal court à partir du moment où la signature du document figure dans la base nationale des signatures publiques : prévoyez une marge si ce n'est pas encore le cas.",
  },
  {
    q: "Mon pays n'est pas signataire de la Convention de La Haye. Que faire ?",
    a: "Il faut en général faire légaliser le document : d'abord par le notariat, compétent depuis le 1er septembre 2025, puis par l'ambassade ou le consulat du pays de destination en France. Certains pays dispensent de toute formalité : vérifiez la règle applicable dans le récapitulatif par pays du ministère des Affaires étrangères.",
  },
  {
    q: "Peut-on apostiller une traduction assermentée ?",
    a: "Oui, à trois conditions : la traduction est faite par un traducteur assermenté, sa signature a été certifiée (certification matérielle de signature) et la traduction est présentée avec le document d'origine.",
  },
];

const signataires = [
  "Algérie (depuis juillet 2026)", "Allemagne", "Arabie saoudite", "Argentine", "Australie",
  "Autriche", "Belgique", "Brésil", "Canada", "Chili", "Chine", "Colombie", "Espagne", "États-Unis", "Grèce", "Inde",
  "Italie", "Japon", "Maroc", "Mexique", "Pays-Bas",
  "Pologne", "Portugal", "Roumanie", "Royaume-Uni", "Russie",
  "Sénégal", "Suisse", "Tunisie", "Turquie", "Ukraine",
];

const nonSignataires = [
  "Côte d'Ivoire", "Cameroun", "Mali", "Madagascar", "Égypte", "Liban",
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
            Apostille et traduction assermentée : guide pratique
          </h1>
          <p className="text-navy-300 text-sm mt-4">Mis à jour le 11 décembre 2026 · 8 min de lecture</p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-navy max-w-none">

          <div className="not-prose bg-gold-50 border border-gold-200 rounded-xl p-5 mb-8 flex gap-3">
            <CheckCircle className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
            <p className="text-navy-700 text-sm leading-relaxed">
              <strong>Vous avez besoin d&apos;une apostille ou d&apos;une traduction pour un document officiel ?</strong>{" "}
              <Link href="/apostille" className="text-gold-600 font-semibold hover:underline">Voir notre service apostille →</Link>
            </p>
          </div>

          <p className="text-lg text-navy-600 leading-relaxed">
            Lorsque vous devez faire valoir un document officiel à l&apos;étranger, deux démarches complémentaires peuvent être nécessaires : l&apos;<strong>apostille</strong> et la <strong>traduction assermentée</strong>. Ce guide vous explique quand et comment combiner ces deux procédures.
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Qu&apos;est-ce qu&apos;une apostille ?</h2>
          <p className="text-navy-600 leading-relaxed">
            L&apos;apostille est un certificat d&apos;authenticité délivré par une autorité compétente (en France, le notariat depuis le 1er mai 2025) qui atteste de la véracité de la signature, de la qualité du signataire et de l&apos;identité du sceau apposé sur un document public. Elle a été instaurée par la <strong>Convention de La Haye du 5 octobre 1961</strong>, qui compte 130 parties en 2026.
          </p>
          <p className="text-navy-600 leading-relaxed">
            Attention : l&apos;apostille <strong>n&apos;est pas une traduction</strong>. Elle authentifie uniquement la forme du document original. Si le pays destinataire ne comprend pas la langue du document, une traduction assermentée reste indispensable en complément.
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Apostille et traduction : dans quel ordre ?</h2>
          <p className="text-navy-600 leading-relaxed">L&apos;ordre dépend du sens de la démarche :</p>
          <div className="not-prose space-y-4 my-6">
            <div className="bg-navy-50 rounded-xl p-5 border border-navy-100">
              <p className="font-semibold text-navy-900 mb-1">Document français → pays étranger</p>
              <p className="text-navy-600 text-sm">Faites d&apos;abord <strong>apostiller le document original</strong> par le notariat, puis faites-le <strong>traduire par un traducteur assermenté du pays de destination</strong>.</p>
            </div>
            <div className="bg-gold-50 rounded-xl p-5 border border-gold-100">
              <p className="font-semibold text-navy-900 mb-1">Document étranger → France</p>
              <p className="text-navy-600 text-sm">Le document doit être <strong>apostillé dans son pays d&apos;origine</strong>, puis <strong>traduit par un traducteur assermenté inscrit en France</strong>.</p>
            </div>
          </div>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Quand l&apos;apostille est-elle nécessaire ?</h2>
          <ul className="space-y-2">
            {[
              "Utilisation d'un document dans un pays signataire de la Convention de La Haye",
              "Mariage à l'étranger (actes d'état civil français)",
              "Inscription dans une université étrangère",
              "Création d'entreprise dans un autre pays",
              "Procédures judiciaires ou successorales internationales",
              "Adoption internationale",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-navy-600 list-none">
                <CheckCircle className="w-4 h-4 text-gold-500 mt-1 shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Pays signataires et non-signataires</h2>
          <p className="text-navy-600 leading-relaxed">
            La Convention de La Haye compte 130 parties. Plusieurs pays l&apos;ont rejointe récemment, dont la Chine et le Sénégal en 2023, puis l&apos;Algérie en 2026. La liste officielle est tenue à jour par la{" "}
            <a href="https://www.hcch.net/fr/instruments/conventions/status-table/?cid=41" target="_blank" rel="noopener" className="text-gold-600 hover:underline">Conférence de La Haye</a>.
          </p>
          <p className="text-navy-600 leading-relaxed">
            Dans l&apos;Union européenne, les documents d&apos;état civil (naissance, mariage, décès…) circulent entre États membres <strong>sans apostille</strong>. Vous pouvez aussi demander à la mairie un <strong>formulaire multilingue</strong>, qui évite souvent la traduction. L&apos;administration destinataire peut toutefois en demander une si nécessaire.
          </p>
          <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
            <div className="bg-green-50 border border-green-100 rounded-xl p-5">
              <p className="font-semibold text-green-800 mb-3 text-sm uppercase tracking-wide">Parties à la convention — apostille</p>
              <div className="flex flex-wrap gap-2">
                {signataires.map((pays) => (
                  <span key={pays} className="px-2.5 py-1 bg-white border border-green-200 rounded-full text-green-800 text-xs font-medium">{pays}</span>
                ))}
              </div>
            </div>
            <div className="bg-red-50 border border-red-100 rounded-xl p-5">
              <p className="font-semibold text-red-800 mb-3 text-sm uppercase tracking-wide">Hors convention — légalisation en général</p>
              <div className="flex flex-wrap gap-2">
                {nonSignataires.map((pays) => (
                  <span key={pays} className="px-2.5 py-1 bg-white border border-red-200 rounded-full text-red-800 text-xs font-medium">{pays}</span>
                ))}
              </div>
              <p className="text-red-700 text-xs mt-3 italic">Liste non exhaustive. Des accords bilatéraux peuvent dispenser de formalité : vérifiez auprès de l&apos;ambassade concernée.</p>
            </div>
          </div>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Comment obtenir une apostille en France ?</h2>
          <p className="text-navy-600 leading-relaxed">
            Depuis le <strong>1er mai 2025</strong>, l&apos;apostille est délivrée par les <strong>notaires</strong>, dans 15 centres régionaux. Les Cours d&apos;appel ne s&apos;en chargent plus. La{" "}
            <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1400" target="_blank" rel="noopener" className="text-gold-600 hover:underline">fiche officielle de Service-Public</a> détaille la démarche.
          </p>
          <div className="not-prose grid sm:grid-cols-3 gap-4 my-6 text-center">
            {[
              { label: "Redevance officielle", value: "10 € HT", note: "Par acte, en délai normal, jusqu'à 3 actes" },
              { label: "Délai normal", value: "3 jours ouvrés", note: "24 h en délai rapide (20 € HT)" },
              { label: "Qui la délivre", value: "Les notaires", note: "Depuis le 1er mai 2025" },
            ].map((item) => (
              <div key={item.label} className="bg-navy-50 rounded-xl p-4 border border-navy-100">
                <p className="text-xs font-semibold text-navy-400 uppercase tracking-wide mb-1">{item.label}</p>
                <p className="text-xl font-heading font-bold text-navy-900">{item.value}</p>
                <p className="text-navy-500 text-xs mt-1">{item.note}</p>
              </div>
            ))}
          </div>
          <p className="text-navy-600 leading-relaxed">
            La demande se fait en ligne sur la plateforme du notariat ou au guichet de l&apos;un des centres. Les actes établis par un agent diplomatique ou consulaire ne peuvent pas être apostillés.
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Pays hors convention : la légalisation</h2>
          <p className="text-navy-600 leading-relaxed">
            Pour les pays qui n&apos;ont pas rejoint la Convention de La Haye, une <strong>légalisation</strong>{" "}remplace en général l&apos;apostille. Elle demande une étape de plus, auprès du consulat.
          </p>
          <ol className="space-y-3 list-none pl-0">
            {[
              { n: "1", text: "Légalisation par le notariat, compétent depuis le 1er septembre 2025 à la place du ministère des Affaires étrangères." },
              { n: "2", text: "Seconde légalisation par l'ambassade ou le consulat du pays de destination en France." },
              { n: "3", text: "Traduction assermentée du document légalisé, si nécessaire." },
            ].map((step) => (
              <li key={step.n} className="flex items-start gap-3 text-navy-600">
                <span className="w-7 h-7 rounded-full bg-navy-800 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">{step.n}</span>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
          <div className="not-prose bg-amber-50 border border-amber-200 rounded-xl p-5 my-6 flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-amber-800 text-sm leading-relaxed">Le délai et le coût de l&apos;étape consulaire varient d&apos;un pays à l&apos;autre. Renseignez-vous auprès du consulat concerné avant d&apos;engager les démarches.</p>
          </div>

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
              <li><Link href="/apostille" className="text-gold-600 hover:text-gold-700 font-medium text-sm hover:underline">Notre service apostille et légalisation →</Link></li>
              <li><Link href="/blog/traduction-acte-de-naissance" className="text-gold-600 hover:text-gold-700 font-medium text-sm hover:underline">Traduction assermentée d&apos;un acte de naissance →</Link></li>
              <li><Link href="/traduction-documents-officiels" className="text-gold-600 hover:text-gold-700 font-medium text-sm hover:underline">Tous nos services de traduction de documents officiels →</Link></li>
            </ul>
          </div>

          <BlogCTA />
        </div>
      </section>
    </article>
  );
}
