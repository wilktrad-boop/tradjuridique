import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Prix d'une traduction assermentée : tarifs 2026",
  description:
    "Combien coûte une traduction assermentée en France ? Tarifs mis à jour 2026 par document et par langue, facteurs de variation et conseils pour payer moins cher.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/blog/prix-traduction-assermentee",
  },
};

const faqItems = [
  {
    q: "Les tarifs des traducteurs assermentés sont-ils réglementés ?",
    a: "Non, les tarifs sont libres en France. Il n'existe pas de grille tarifaire officielle, ce qui explique les écarts entre professionnels. C'est pourquoi il est recommandé de demander un devis détaillé avant toute commande.",
  },
  {
    q: "La TVA s'applique-t-elle sur une traduction assermentée ?",
    a: "Cela dépend du statut du prestataire. Les traducteurs en auto-entreprise sous le seuil de franchise de TVA en sont exonérés. Les agences de traduction appliquent généralement la TVA au taux normal de 20%. Vérifiez si le devis est HT ou TTC.",
  },
  {
    q: "Un délai express augmente-t-il le tarif ?",
    a: "Oui. Un service express (24-48h) entraîne un surcoût de 30 à 100% par rapport au tarif standard. Pour éviter ce surcoût, anticipez vos démarches dès que possible.",
  },
  {
    q: "Les langues rares coûtent-elles plus cher ?",
    a: "Oui. Les traductions impliquant des langues peu courantes (japonais, coréen, arabe, langues africaines…) sont généralement 20 à 50% plus chères que les langues courantes (anglais, espagnol, allemand), en raison de la plus faible disponibilité des traducteurs assermentés.",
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
          <span className="px-3 py-1 bg-gold-500/10 text-gold-300 text-xs font-semibold rounded-full">Tarifs</span>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mt-4 leading-tight">
            Prix d&apos;une traduction assermentée : tarifs 2026
          </h1>
          <p className="text-navy-300 text-sm mt-4">Mis à jour le 12 mars 2026 · 6 min de lecture</p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 prose prose-navy max-w-none">
          <p className="text-lg text-navy-600 leading-relaxed">
            Le <strong>prix d&apos;une traduction assermentée</strong> est l&apos;une des premières questions que se posent nos clients. Les tarifs varient selon plusieurs facteurs, mais il est possible de donner des fourchettes indicatives pour budgétiser votre projet.
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Tarifs moyens par type de document</h2>
          <div className="not-prose overflow-x-auto rounded-xl border border-navy-100 shadow-sm my-6">
            <table className="w-full text-sm text-navy-700 border-collapse">
              <thead>
                <tr className="bg-navy-800 text-white">
                  <th className="text-left px-4 py-3 font-semibold rounded-tl-xl">Document</th>
                  <th className="text-left px-4 py-3 font-semibold">Prix indicatif</th>
                  <th className="text-left px-4 py-3 font-semibold rounded-tr-xl">Délai standard</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Acte de naissance", "55 – 85€", "2-3 jours"],
                  ["Acte de mariage", "55 – 85€", "2-3 jours"],
                  ["Permis de conduire", "48 – 78€", "1-2 jours"],
                  ["Diplôme / Relevé de notes", "63 – 93€", "2-3 jours"],
                  ["Casier judiciaire", "55 – 85€", "2-3 jours"],
                  ["Contrat (par page)", "63 – 108€", "3-5 jours"],
                  ["Acte notarié (par page)", "70 – 115€", "3-5 jours"],
                  ["Statuts de société (par page)", "63 – 100€", "3-5 jours"],
                  ["Langue rare (japonais, arabe, coréen…)", "+20 à +50% vs langue courante", "selon disponibilité"],
                ].map(([doc, prix, delai], i) => (
                  <tr key={doc} className={i % 2 === 0 ? "bg-white" : "bg-navy-50/60"}>
                    <td className="px-4 py-3 font-medium border-b border-navy-100">{doc}</td>
                    <td className="px-4 py-3 border-b border-navy-100">{prix}</td>
                    <td className="px-4 py-3 border-b border-navy-100">{delai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-navy-500 text-sm italic">
            Tarifs indicatifs, langues courantes (anglais, espagnol, allemand, italien). Prix final selon la paire de langues, la complexité et le délai.{" "}
            <Link href="/tarifs" className="text-gold-600 hover:underline">Voir nos forfaits détaillés →</Link>
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Facteurs qui influencent le prix</h2>

          <h3 className="text-lg font-semibold text-navy-800">La paire de langues</h3>
          <p className="text-navy-600 leading-relaxed">
            Les traductions depuis ou vers des langues courantes (anglais, espagnol, allemand) sont généralement moins chères que les langues rares (japonais, coréen, arabe). L&apos;offre de traducteurs assermentés pour les langues rares étant limitée, les délais peuvent aussi être plus longs.
          </p>

          <h3 className="text-lg font-semibold text-navy-800">Le volume du document</h3>
          <p className="text-navy-600 leading-relaxed">
            Les documents courts (1-2 pages) comme les actes d&apos;état civil sont souvent facturés au forfait. Pour les documents longs (contrats, statuts), la facturation se fait à la page ou au mot, avec des tarifs dégressifs pour les gros volumes.
          </p>

          <h3 className="text-lg font-semibold text-navy-800">L&apos;urgence</h3>
          <p className="text-navy-600 leading-relaxed">
            Un service express (24-48h) entraîne un surcoût de 30 à 100% par rapport au tarif standard. Anticipez vos besoins pour bénéficier des meilleurs tarifs — la plupart des dossiers n&apos;ont pas besoin d&apos;une livraison le lendemain.
          </p>

          <h3 className="text-lg font-semibold text-navy-800">La complexité juridique</h3>
          <p className="text-navy-600 leading-relaxed">
            Un contrat d&apos;acquisition ou un brevet technique nécessite plus de temps qu&apos;un acte de naissance. La densité du vocabulaire juridique et la longueur des phrases impactent directement le tarif.
          </p>

          <h2 className="text-2xl font-heading font-bold text-navy-900">Comment obtenir le meilleur prix ?</h2>
          <p className="text-navy-600 leading-relaxed">
            Trois réflexes pour optimiser le coût de vos traductions assermentées :
          </p>
          <ul className="space-y-2 text-navy-600">
            <li><strong>Anticipez :</strong> évitez les frais d&apos;urgence en commandant dès que vous connaissez votre délai.</li>
            <li><strong>Regroupez vos documents :</strong> si vous avez plusieurs documents à traduire, les agences proposent souvent des tarifs dégressifs sur volume.</li>
            <li><strong>Demandez un devis écrit :</strong> prix tout compris (traduction + cachet + envoi postal si besoin) pour éviter les surprises.</li>
          </ul>

          <div className="not-prose bg-navy-50 border border-navy-100 rounded-xl p-6 my-8">
            <p className="text-xs font-semibold text-navy-400 uppercase tracking-wide mb-3">À lire aussi</p>
            <ul className="space-y-2">
              <li><Link href="/tarifs" className="text-gold-600 hover:text-gold-700 font-medium text-sm hover:underline">Nos forfaits Standard, Express et Urgent →</Link></li>
              <li><Link href="/traduction-assermentee" className="text-gold-600 hover:text-gold-700 font-medium text-sm hover:underline">Notre service de traduction assermentée →</Link></li>
              <li><Link href="/blog/difference-traduction-assermentee-certifiee" className="text-gold-600 hover:text-gold-700 font-medium text-sm hover:underline">Traduction assermentée ou certifiée : quelle différence ? →</Link></li>
            </ul>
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

          <BlogCTA />
        </div>
      </section>
    </article>
  );
}
