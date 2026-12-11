import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traduction assermentée pour particuliers",
  description:
    "Traduction assermentée pour particuliers : actes d'état civil, diplômes étrangers, permis de conduire, dossiers d'immigration. Traducteurs experts, devis gratuit sous 2h.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/traduction-particuliers",
  },
};

const situations = [
  {
    title: "Immigration et naturalisation",
    description:
      "Demande de titre de séjour, naturalisation, regroupement familial, demande d'asile (OFPRA). Actes d'état civil étrangers traduits et certifiés conformes aux exigences des préfectures.",
    documents: [
      "Acte de naissance étranger",
      "Acte de mariage étranger",
      "Casier judiciaire étranger",
      "Passeport et documents d'identité",
      "Jugements de divorce étrangers",
    ],
  },
  {
    title: "Études et diplômes",
    description:
      "Inscription dans une université française ou étrangère, reconnaissance de diplôme, équivalences académiques, dossiers Campus France.",
    documents: [
      "Diplômes et attestations",
      "Relevés de notes",
      "Lettres de recommandation",
      "Dossiers scolaires",
      "Certificats de scolarité",
    ],
  },
  {
    title: "Mariage et famille",
    description:
      "Mariage avec un ressortissant étranger, adoption internationale, garde d'enfants transfrontalière. Traductions officielles de tous les documents d'état civil exigés.",
    documents: [
      "Acte de naissance pour mariage",
      "Certificat de coutume",
      "Jugement de divorce étranger",
      "Acte de décès étranger",
      "Document d'adoption international",
    ],
  },
  {
    title: "Achat immobilier à l'étranger",
    description:
      "Acquisition d'un bien immobilier hors de France ou vente d'un bien en France par un non-francophone. Traduction des actes notariés, compromis et documents bancaires.",
    documents: [
      "Compromis de vente",
      "Acte authentique notarié",
      "Documents bancaires",
      "Procuration",
      "Contrats de prêt",
    ],
  },
  {
    title: "Permis de conduire étranger",
    description:
      "Échange de votre permis de conduire étranger contre un permis français. Traduction obligatoire pour les permis hors UE, reconnue par l'ANTS et les préfectures.",
    documents: ["Permis de conduire étranger", "Relevé de points", "Attestation d'authenticité"],
  },
  {
    title: "Succession internationale",
    description:
      "Héritage comportant des biens ou des héritiers à l'étranger. Traduction des testaments, actes de propriété et documents bancaires étrangers pour votre notaire.",
    documents: [
      "Testament étranger",
      "Acte de propriété étranger",
      "Documents bancaires étrangers",
      "Acte de décès étranger",
      "Certificats d'hérédité",
    ],
  },
];

const steps = [
  {
    step: "01",
    title: "Envoyez votre document",
    description:
      "Transmettez une photo ou un scan lisible de votre document via notre formulaire de devis ou par email. L'original n'est pas nécessaire dans la plupart des cas.",
  },
  {
    step: "02",
    title: "Devis gratuit sous 2h",
    description:
      "Nous analysons votre document et vous envoyons un devis précis incluant le prix et le délai de livraison. Sans engagement.",
  },
  {
    step: "03",
    title: "Traduction par un expert",
    description:
      "Un traducteur assermenté inscrit à la Cour d'appel réalise votre traduction. Il y appose son cachet officiel et sa signature.",
  },
  {
    step: "04",
    title: "Livraison numérique et/ou postale",
    description:
      "Vous recevez votre traduction en PDF signé par email. Si l'original certifié est requis (préfecture, consulat), nous vous l'envoyons par courrier recommandé.",
  },
];

export default function TraductionParticuliersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Traduction assermentée pour particuliers",
            provider: {
              "@type": "ProfessionalService",
              name: "ATJ - Agence de Traduction Juridique",
            },
            description:
              "Traduction assermentée pour particuliers : immigration, diplômes, état civil, permis de conduire, succession internationale.",
            areaServed: "FR",
            serviceType: "Traduction assermentée particuliers",
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/hero-dossier.webp"
        note={<>Particuliers</>}
        title={<>Traduction assermentée pour particuliers</>}
        lead={
          <>
            Immigration, mariage international, diplôme étranger, permis de conduire, succession…
            ATJ vous accompagne dans toutes vos démarches administratives et juridiques personnelles
            avec des traductions officielles reconnues par les préfectures, les consulats et les
            administrations françaises.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis gratuit
        </Link>
        <Link href="/contact" className="btn btn-line">
          Poser une question
        </Link>
      </PageHero>

      {/* Reassurance strip */}
      <div className="border-b border-line bg-sheet">
        <div className="wrap grid gap-x-8 gap-y-4 py-6 sm:grid-cols-3">
          {[
            { label: "Devis sous 2h", sub: "Réponse rapide garantie" },
            { label: "Traducteurs assermentés", sub: "Inscrits à la Cour d'appel" },
            { label: "Accepté partout", sub: "Préfectures, consulats, notaires" },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-medium">{item.label}</p>
              <p className="small">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Situations */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Vos situations, nos solutions</h2>
            <p className="txt">
              Quelle que soit votre démarche, nous traduisons les documents officiels dont vous avez
              besoin, dans les délais imposés par vos administrations.
            </p>
          </div>
          <div className="items">
            {situations.map((situation) => (
              <div key={situation.title} className="item">
                <h3 className="h3">{situation.title}</h3>
                <p className="txt">{situation.description}</p>
                <ul className="space-y-2">
                  {situation.documents.map((doc) => (
                    <li key={doc} className="check">
                      <Check aria-hidden />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Comment ça marche ?</h2>
            <p className="txt">
              Une procédure simple et transparente, du premier contact à la livraison.
            </p>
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

      {/* Pricing */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <span className="note mb-2 block">Devis particuliers</span>
            <h2 className="h2">Un prix clair, fixé avant la commande</h2>
          </div>
          <div className="max-w-[700px]">
            <p className="txt">
              Chaque traduction est chiffrée sur{" "}
              <strong className="font-medium text-ink">devis gratuit</strong>, à partir de votre
              document.
            </p>
            <p className="txt">
              Le prix dépend de la langue, de la longueur, de la complexité et du délai.
            </p>
            <ul className="my-6 space-y-2">
              {[
                "Devis gratuit et sans engagement",
                "Prix fixe confirmé avant commande",
                "Livraison numérique incluse",
                "Envoi postal en option",
                "Service express disponible sous 24h",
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
              <p className="h3 font-heading">Obtenez votre prix exact</p>
              <p className="small">Devis gratuit sous 2h</p>
            </div>
            <div className="actions">
              <Link href="/devis" className="btn">
                Demander un devis
              </Link>
              <Link href="/contact" className="btn btn-line">
                Poser une question
              </Link>
            </div>
          </div>

          <p className="aside max-w-[700px]">
            L&apos;original du document n&apos;est généralement pas nécessaire. Une photo nette ou
            un scan suffit dans la plupart des cas. Si votre administration exige l&apos;original
            certifié papier, nous vous le faisons parvenir par courrier recommandé.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Ils ont simplifié leurs démarches avec ATJ</h2>
          </div>
          <div className="items">
            {[
              {
                quote:
                  "J'avais besoin de mon acte de naissance roumain traduit pour ma demande de naturalisation. ATJ m'a fourni la traduction en 2 jours, acceptée sans problème par la préfecture.",
                author: "Sofia M., Paris — naturalisation française",
              },
              {
                quote:
                  "Mon diplôme argentin devait être traduit pour mon inscription en master. Le devis est arrivé en moins d'une heure, et j'ai reçu ma traduction le lendemain. Impeccable.",
                author: "Lucas R., Lyon — équivalence de diplôme",
              },
              {
                quote:
                  "Pour mon mariage avec mon compagnon sénégalais, nous avons eu besoin de plusieurs actes traduits. ATJ a tout géré, y compris le certificat de coutume. Très professionnel.",
                author: "Camille D., Bordeaux — mariage international",
              },
              {
                quote:
                  "J'ai échangé mon permis de conduire marocain contre un permis français. La traduction d'ATJ a été acceptée du premier coup par l'ANTS. Tarif clair et délai respecté.",
                author: "Youssef B., Marseille — échange de permis",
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

      {/* FAQ rapide */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Questions fréquentes</h2>
          </div>
          <div className="faq">
            {[
              {
                q: "Dois-je envoyer l'original de mon document ?",
                a: "Non. Une copie numérique lisible (scan ou photo nette) suffit dans la grande majorité des cas. Si votre administration exige l'original papier certifié, nous pouvons vous l'expédier par courrier recommandé moyennant des frais de port.",
              },
              {
                q: "Ma traduction sera-t-elle acceptée par la préfecture ?",
                a: "Oui. Nos traducteurs sont inscrits sur les listes officielles des experts judiciaires des Cours d'appel françaises. Leurs traductions portent le cachet officiel et la signature requise par toutes les préfectures, l'OFPRA, les consulats et les notaires.",
              },
              {
                q: "Combien de temps faut-il pour recevoir ma traduction ?",
                a: "Le délai standard est de 2 à 5 jours ouvrables. Un service express sous 48h et un service urgent sous 24h sont disponibles pour les situations pressées.",
              },
              {
                q: "Puis-je obtenir une traduction certifiée pour une démarche à l'étranger ?",
                a: "Oui. Nous pouvons aussi vous aider à faire apposer une apostille sur votre document si le pays destinataire est signataire de la Convention de La Haye. Consultez notre page dédiée à l'apostille pour en savoir plus.",
              },
            ].map((faq) => (
              <details key={faq.q}>
                <summary className="h3">{faq.q}</summary>
                <p className="txt">{faq.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/faq" className="link">
              Voir toutes les questions fréquentes
            </Link>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Prêt à lancer votre démarche ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Envoyez-nous votre document, recevez un devis en 2h et votre traduction assermentée en
              quelques jours.
            </p>
            <div className="actions">
              <Link href="/devis" className="btn">
                Demander un devis gratuit
              </Link>
              <Link href="/apostille" className="btn btn-line">
                En savoir plus sur l&apos;apostille
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
