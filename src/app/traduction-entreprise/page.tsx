import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traduction juridique pour entreprises : contrats, RH",
  description:
    "Service de traduction juridique pour entreprises : contrats internationaux, documents RH, conformité réglementaire, appels d'offres. Traducteurs assermentés, devis gratuit.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/traduction-entreprise",
  },
};

const features = [
  {
    title: "Confidentialité des affaires",
    description:
      "Vos documents stratégiques (contrats, accords de confidentialité, plans d'affaires) sont traités sous strict secret professionnel. Signature de NDA sur demande.",
  },
  {
    title: "Précision terminologique",
    description:
      "Nos traducteurs sont spécialisés par secteur — droit des affaires, RH, finance, propriété intellectuelle — pour une terminologie irréprochable dans chaque domaine.",
  },
  {
    title: "Délais adaptés aux projets",
    description:
      "Livraison standard sous 3–5 jours, express sous 48h. Pour les projets de grande envergure, nous établissons un planning de livraison en phases adapté à vos échéances.",
  },
  {
    title: "30+ langues",
    description:
      "Vos partenaires, fournisseurs et clients sont partout dans le monde. Nous couvrons toutes les combinaisons linguistiques nécessaires à vos opérations internationales.",
  },
  {
    title: "Devis adapté aux volumes",
    description:
      "Conditions préférentielles pour les contrats-cadres et volumes récurrents. Facturation mensuelle consolidée disponible pour les grandes entreprises.",
  },
  {
    title: "Interlocuteur dédié",
    description:
      "Un chef de projet attitré pour chaque compte entreprise. Suivi de vos commandes, historique des traductions et gestion des glossaires maison.",
  },
];

const useCases = [
  {
    title: "Développement international",
    items: [
      "Contrats de distribution et d'agence",
      "Joint-ventures et accords de partenariat",
      "Documents de due diligence M&A",
      "Statuts de filiales étrangères",
    ],
  },
  {
    title: "Ressources humaines",
    items: [
      "Contrats de travail internationaux",
      "Règlements intérieurs et chartes",
      "Documents de mobilité internationale",
      "Fiches de poste et offres d'emploi",
    ],
  },
  {
    title: "Conformité et réglementation",
    items: [
      "Politiques de conformité (RGPD, AML)",
      "Rapports réglementaires",
      "Déclarations douanières",
      "Certifications et normes ISO",
    ],
  },
  {
    title: "Finance et comptabilité",
    items: [
      "Rapports annuels et bilans",
      "Prospectus et mémoranda d'information",
      "Contrats de financement et prêts",
      "Documents bancaires et garanties",
    ],
  },
  {
    title: "Propriété intellectuelle",
    items: [
      "Brevets et demandes PCT",
      "Licences de marques et logiciels",
      "Accords de transfert de technologie",
      "Contrats de R&D et NDA",
    ],
  },
  {
    title: "Appels d'offres et marchés",
    items: [
      "Dossiers de candidature internationaux",
      "Spécifications techniques",
      "Cahiers des charges",
      "Réponses à des marchés publics étrangers",
    ],
  },
];

const steps = [
  {
    step: "01",
    title: "Analyse du projet",
    description:
      "Nous analysons le volume, les langues, les délais et la complexité de vos documents pour vous proposer le plan de traduction le plus adapté.",
  },
  {
    step: "02",
    title: "Devis et planning",
    description:
      "Recevez un devis détaillé avec un planning de livraison en phases si nécessaire. Pour les clients récurrents, des conditions préférentielles s'appliquent dès la première commande.",
  },
  {
    step: "03",
    title: "Traduction spécialisée",
    description:
      "Vos documents sont confiés à des traducteurs spécialisés dans votre secteur, avec relecture par un second expert pour les projets complexes.",
  },
  {
    step: "04",
    title: "Livraison et suivi",
    description:
      "Livraison dans le format souhaité (Word, PDF, bilingue). Révisions incluses. Archivage de vos glossaires pour la cohérence terminologique à long terme.",
  },
];

export default function TraductionEntreprisePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Traduction juridique pour entreprises",
            provider: {
              "@type": "ProfessionalService",
              name: "ATJ - Agence de Traduction Juridique",
            },
            description:
              "Service de traduction juridique pour entreprises : contrats internationaux, RH, conformité, propriété intellectuelle. Devis sur mesure et interlocuteur dédié.",
            areaServed: "FR",
            serviceType: "Traduction juridique entreprise",
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/team-office.webp"
        note={<>Entreprises &amp; organisations</>}
        title={<>Traduction juridique pour les entreprises</>}
        lead={
          <>
            Contrats internationaux, documents RH, conformité réglementaire, propriété
            intellectuelle… ATJ accompagne les entreprises françaises et étrangères dans toutes
            leurs opérations nécessitant une traduction juridique précise et confidentielle.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis
        </Link>
        <Link href="/contact" className="btn btn-line">
          Parler à un expert
        </Link>
      </PageHero>

      {/* Features */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Un service taillé pour les exigences de l&apos;entreprise</h2>
            <p className="txt">
              Nous comprenons vos contraintes : délais serrés, terminologie sectorielle, volumes
              importants et obligation absolue de confidentialité.
            </p>
          </div>
          <div className="items">
            {features.map((feature) => (
              <div key={feature.title} className="item">
                <h3 className="h3">{feature.title}</h3>
                <p className="txt">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Documents et cas d&apos;usage</h2>
            <p className="txt">
              Nous intervenons sur l&apos;ensemble du cycle de vie des documents juridiques et
              administratifs de votre entreprise.
            </p>
          </div>
          <div className="items">
            {useCases.map((uc) => (
              <div key={uc.title} className="item">
                <h3 className="h3">{uc.title}</h3>
                <ul className="space-y-2">
                  {uc.items.map((item) => (
                    <li key={item} className="check">
                      <Check aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Notre processus pour les entreprises</h2>
            <p className="txt">Un accompagnement structuré du brief à la livraison finale.</p>
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div key={s.step}>
                <div className="step-n">{s.step}</div>
                <h3 className="h3">{s.title}</h3>
                <p className="txt">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing callout */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <span className="note mb-2 block">Devis entreprise</span>
            <h2 className="h2">Un devis adapté à vos volumes</h2>
          </div>
          <div className="max-w-[700px]">
            <p className="txt">
              Chaque projet fait l&apos;objet d&apos;un{" "}
              <strong className="font-medium text-ink">devis gratuit</strong>, établi selon les
              langues, le volume et les délais. Contrats-cadres annuels disponibles pour les
              entreprises avec besoins récurrents.
            </p>
            <ul className="my-6 space-y-2">
              {[
                "Facturation mensuelle consolidée",
                "Glossaires métier conservés et réutilisés",
                "Interlocuteur dédié et reporting mensuel",
                "Priorité de traitement sur les urgences",
              ].map((item) => (
                <li key={item} className="check">
                  <Check aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/tarifs" className="link">
              Comment est établi votre devis
            </Link>
          </div>
          <div className="panel flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="h3 font-heading">Obtenez votre devis personnalisé</p>
              <p className="small">Réponse sous 2h ouvrées</p>
            </div>
            <div className="actions">
              <Link href="/devis" className="btn">
                Demander un devis
              </Link>
              <Link href="/contact" className="btn btn-line">
                Parler à un expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Ils nous font confiance</h2>
          </div>
          <div className="items">
            {[
              {
                quote:
                  "ATJ traduit l'ensemble de nos contrats fournisseurs internationaux depuis deux ans. La cohérence terminologique et la rigueur sont au rendez-vous à chaque livraison.",
                author: "Direction achats, groupe agroalimentaire",
              },
              {
                quote:
                  "Nous avons fait appel à ATJ pour la traduction de notre documentation RH lors de notre expansion en Europe. Délais tenus, qualité impeccable.",
                author: "DRH, startup technologique, Paris",
              },
              {
                quote:
                  "La gestion des urgences est excellente. Pour nos appels d'offres à l'international, ATJ a su mobiliser les ressources nécessaires en très peu de temps.",
                author: "Responsable juridique, cabinet de conseil",
              },
              {
                quote:
                  "Le glossaire maison qu'ATJ maintient pour nous est un vrai atout. La terminologie est cohérente d'un document à l'autre, ce qui compte beaucoup dans nos dossiers réglementaires.",
                author: "Compliance officer, société pharmaceutique",
              },
            ].map((t) => (
              <figure key={t.author} className="item">
                <blockquote className="font-heading text-lg leading-[30px]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="small mt-3">{t.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Faisons connaissance</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Transmettez-nous votre premier projet et découvrez un service de traduction juridique
              à la hauteur de vos exigences professionnelles.
            </p>
            <div className="actions">
              <Link href="/devis" className="btn">
                Soumettre un projet
              </Link>
              <Link href="/contact" className="btn btn-line">
                Parler à un expert
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
