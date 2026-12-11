import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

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
  },
];

const criteria = [
  {
    title: "La langue",
    desc: "Plus les traducteurs assermentés sont nombreux dans votre langue, plus le prix et le délai sont bas.",
  },
  {
    title: "La longueur",
    desc: "Nombre de pages, mais aussi quantité de texte, tampons, mentions marginales et annexes.",
  },
  {
    title: "La complexité",
    desc: "Un contrat ou un acte notarié demande plus de travail qu'un acte d'état civil standard.",
  },
  {
    title: "Le délai",
    desc: "Une livraison sous 24 ou 48 h mobilise un traducteur en priorité.",
  },
];

export default function TarifsPage() {
  return (
    <>
      <PageHero
        image="/images/hero-dossier.webp"
        title={<>Le prix de votre traduction juridique, sur devis</>}
        lead={
          <>
            Chaque document est différent : nous chiffrons le vôtre, pas une moyenne. Le devis est
            gratuit, sans engagement, et le prix est ferme avant la commande.
          </>
        }
      />

      {/* Critères du devis */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">De quoi dépend le prix ?</h2>
          </div>
          <div className="items">
            {criteria.map((item) => (
              <div key={item.title} className="item">
                <h3 className="h3">{item.title}</h3>
                <p className="txt">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Trois délais possibles</h2>
          </div>
          <div>
            <div className="grid gap-x-10 md:grid-cols-3">
              {plans.map((plan) => (
                <div key={plan.name} className="item">
                  <h3 className="h3">{plan.name}</h3>
                  <p className="small mt-1">{plan.description}</p>
                  <p className="mt-4 mb-4 font-medium">{plan.delay}, sur devis</p>
                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="check">
                        <Check aria-hidden />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="panel mt-8">
              <h3 className="h3">Pour recevoir un prix exact</h3>
              <p className="txt mt-2 mb-5 max-w-[640px]">
                Envoyez un scan ou une photo lisible de toutes les pages, verso compris. Précisez la
                langue souhaitée, l&apos;administration destinataire et votre date limite.
              </p>
              <Link href="/devis" className="btn">
                Demander un devis gratuit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Volume discounts */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Un devis adapté aux volumes importants</h2>
          </div>
          <div>
            <p className="mb-6 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Cabinets d&apos;avocats, notaires, entreprises : bénéficiez de conditions
              préférentielles pour vos traductions juridiques régulières.
            </p>
            <Link href="/contact" className="btn">
              Parlons de vos besoins
            </Link>
            <p className="txt mt-6">
              Consultez aussi notre guide détaillé :{" "}
              <Link href="/blog/prix-traduction-assermentee" className="link">
                Prix d&apos;une traduction assermentée : de quoi dépend le devis →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
