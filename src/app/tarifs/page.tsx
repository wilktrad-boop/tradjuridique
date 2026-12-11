import Link from "next/link";
import type { Metadata } from "next";
import { Check, ArrowRight, AlertCircle, Languages, FileText, Scale, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Prix d'une traduction juridique : tarif sur devis",
  description:
    "Le prix d'une traduction juridique ou assermentée est établi sur devis gratuit : langue, longueur, complexité, délai. Prix ferme avant la commande.",
  alternates: { canonical: "https://www.agence-traduction-juridique.fr/tarifs" },
};

const plans = [
  {
    name: "Standard",
    delay: "2 à 5 jours ouvrables",
    description: "Pour les projets sans urgence particulière.",
    features: [
      "Traduction par un traducteur assermenté",
      "Certification conforme à l'original",
      "Cachet et signature du traducteur",
      "Révision incluse",
      "Livraison numérique (PDF)",
      "Envoi postal en option",
    ],
    highlighted: false,
  },
  {
    name: "Express",
    delay: "48 heures",
    description: "Traitement prioritaire pour les urgences.",
    features: [
      "Tout le service Standard",
      "Traitement prioritaire",
      "Livraison sous 48h",
      "Suivi personnalisé",
      "Livraison numérique + postale",
      "Interlocuteur dédié",
    ],
    highlighted: true,
  },
  {
    name: "Urgent",
    delay: "24 heures",
    description: "Livraison le jour même ou le lendemain.",
    features: [
      "Tout le service Express",
      "Livraison sous 24h",
      "Service prioritaire absolu",
      "Disponibilité week-end",
      "Envoi recommandé inclus",
      "Support téléphonique direct",
    ],
    highlighted: false,
  },
];

const criteria = [
  {
    icon: Languages,
    title: "La langue",
    desc: "Plus les traducteurs assermentés sont nombreux dans votre langue, plus le prix et le délai sont bas.",
  },
  {
    icon: FileText,
    title: "La longueur",
    desc: "Nombre de pages, mais aussi quantité de texte, tampons, mentions marginales et annexes.",
  },
  {
    icon: Scale,
    title: "La complexité",
    desc: "Un contrat ou un acte notarié demande plus de travail qu'un acte d'état civil standard.",
  },
  {
    icon: Clock,
    title: "Le délai",
    desc: "Une livraison sous 24 ou 48 h mobilise un traducteur en priorité.",
  },
];

export default function TarifsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-6">
            Le prix de votre traduction juridique, <span className="text-gold-400">sur devis</span>
          </h1>
          <p className="text-lg text-navy-200 max-w-2xl mx-auto">
            Chaque document est différent : nous chiffrons le vôtre, pas une moyenne. Le devis est
            gratuit, sans engagement, et le prix est ferme avant la commande.
          </p>
        </div>
      </section>

      {/* Critères du devis */}
      <section className="bg-navy-50/50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-navy-900 mb-12 text-center">
            De quoi dépend le prix ?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {criteria.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-navy-100 shadow-sm">
                <item.icon className="w-6 h-6 text-gold-500 mb-4" />
                <h3 className="font-heading font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-navy-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-navy-900 mb-12 text-center">
            Trois délais possibles
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border ${
                  plan.highlighted
                    ? "bg-navy-800 border-gold-500 shadow-xl shadow-gold-500/10 relative"
                    : "bg-white border-navy-100 shadow-sm"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold-500 text-white text-xs font-bold rounded-full uppercase tracking-wide">
                    Le plus demandé
                  </div>
                )}
                <h3
                  className={`text-xl font-heading font-bold mb-2 ${
                    plan.highlighted ? "text-white" : "text-navy-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-6 ${plan.highlighted ? "text-navy-300" : "text-navy-500"}`}
                >
                  {plan.description}
                </p>
                <div className="mb-2">
                  <span
                    className={`text-3xl font-heading font-bold ${
                      plan.highlighted ? "text-gold-400" : "text-navy-900"
                    }`}
                  >
                    Sur devis
                  </span>
                </div>
                <p
                  className={`text-xs italic mb-2 ${plan.highlighted ? "text-navy-400" : "text-navy-400"}`}
                >
                  Prix selon la paire de langues et la complexité du document
                </p>
                <p
                  className={`text-sm mb-8 ${plan.highlighted ? "text-gold-300" : "text-gold-600"}`}
                >
                  Délai : {plan.delay}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          plan.highlighted ? "text-gold-400" : "text-gold-500"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.highlighted ? "text-navy-200" : "text-navy-600"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/devis"
                  className={`block text-center py-3 rounded-lg font-semibold text-sm transition-colors ${
                    plan.highlighted
                      ? "bg-gold-500 hover:bg-gold-600 text-white"
                      : "bg-navy-800 hover:bg-navy-700 text-white"
                  }`}
                >
                  Demander un devis
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gold-50 rounded-2xl p-8 border border-gold-200">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-gold-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading font-bold text-navy-900 mb-2">
                  Pour recevoir un prix exact
                </h3>
                <p className="text-navy-600 text-sm leading-relaxed">
                  Envoyez un scan ou une photo lisible de toutes les pages, verso compris. Précisez la
                  langue souhaitée, l&apos;administration destinataire et votre date limite, puis
                  demandez un{" "}
                  <Link href="/devis" className="text-gold-600 font-semibold underline">
                    devis gratuit
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Volume discounts */}
      <section className="bg-navy-50/50 py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold text-navy-900 mb-6">
            Un devis adapté aux volumes importants
          </h2>
          <p className="text-navy-600 text-lg mb-10">
            Cabinets d&apos;avocats, notaires, entreprises : bénéficiez de conditions préférentielles
            pour vos traductions juridiques régulières.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-lg transition-all shadow-lg shadow-gold-500/25"
          >
            Parlons de vos besoins <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="mt-8 text-navy-500 text-sm">
            Consultez aussi notre guide détaillé :{" "}
            <Link href="/blog/prix-traduction-assermentee" className="text-gold-600 hover:underline font-medium">
              Prix d&apos;une traduction assermentée : de quoi dépend le devis →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
