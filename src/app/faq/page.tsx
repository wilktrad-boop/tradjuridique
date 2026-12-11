import { PageHero } from "@/components/PageHero";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ traduction assermentée : questions fréquentes",
  description:
    "Toutes les réponses à vos questions sur la traduction assermentée, certifiée et juridique : devis, délais, documents acceptés, valeur légale. ATJ répond.",
  alternates: { canonical: "https://www.agence-traduction-juridique.fr/faq" },
};

const categories = [
  {
    title: "Traduction assermentée",
    questions: [
      {
        q: "Qu'est-ce qu'une traduction assermentée ?",
        a: "Une traduction assermentée (aussi appelée traduction officielle ou traduction jurée) est réalisée par un traducteur inscrit sur la liste des experts judiciaires de la Cour d'appel. Elle porte le cachet, la signature et le numéro d'inscription du traducteur, ce qui lui confère une valeur légale officielle reconnue par les administrations, les tribunaux et les organismes officiels.",
      },
      {
        q: "Quelle est la différence entre traduction assermentée et traduction certifiée ?",
        a: "La traduction assermentée est réalisée par un traducteur inscrit auprès d'une Cour d'appel et a une valeur légale officielle. La traduction certifiée conforme atteste de la fidélité de la traduction à l'original, mais elle n'est pas obligatoirement réalisée par un expert judiciaire. Pour les procédures devant les tribunaux, préfectures ou l'OFPRA, la traduction assermentée est généralement exigée.",
      },
      {
        q: "Ma traduction assermentée sera-t-elle acceptée à l'étranger ?",
        a: "Nos traductions assermentées sont reconnues en France et dans de nombreux pays. Pour certains États, une apostille (certification de la signature du traducteur par les autorités françaises) peut être nécessaire. Nous vous accompagnons dans cette démarche et pouvons vous orienter vers les autorités compétentes.",
      },
      {
        q: "Comment trouver un traducteur assermenté fiable ?",
        a: "Un traducteur assermenté fiable est inscrit sur la liste officielle des experts judiciaires publiée par la Cour d'appel de son ressort. Chez ATJ, tous nos traducteurs assermentés figurent sur ces listes officielles et exercent dans leur langue maternelle, ce qui garantit une qualité irréprochable.",
      },
    ],
  },
  {
    title: "Prix et devis",
    questions: [
      {
        q: "Combien coûte une traduction assermentée ?",
        a: "Le prix est établi sur devis, car il dépend de la langue, du volume, de la complexité du document et du délai. Envoyez un scan ou une photo lisible : vous recevez un devis gratuit, avec un prix ferme avant toute commande.",
      },
      {
        q: "Est-ce que le devis est vraiment gratuit et sans engagement ?",
        a: "Oui, notre devis est entièrement gratuit et sans aucun engagement. Transmettez-nous votre document via le formulaire en ligne ou par email, et nous vous répondons sous quelques heures avec un devis détaillé incluant le prix et le délai de livraison.",
      },
      {
        q: "Y a-t-il des frais supplémentaires (livraison, mise en forme...) ?",
        a: "Le prix du devis comprend la traduction et la certification. La livraison numérique (PDF signé) est incluse. Si vous avez besoin d'un envoi postal de l'original certifié, des frais de port peuvent s'appliquer selon votre localisation. Tout est précisé dans votre devis.",
      },
      {
        q: "Proposez-vous des conditions particulières pour les volumes importants ?",
        a: "Oui. Pour les cabinets d'avocats, notaires et entreprises ayant des besoins réguliers ou des volumes importants, nous établissons un devis adapté au volume. Contactez-nous directement pour obtenir une offre sur mesure.",
      },
    ],
  },
  {
    title: "Délais de livraison",
    questions: [
      {
        q: "Quel est le délai standard pour une traduction assermentée ?",
        a: "Le délai standard est de 2 à 5 jours ouvrables selon le volume et la complexité du document. Pour la plupart des documents courants (acte de naissance, permis de conduire, relevé de notes), nous livrons en 2 à 3 jours.",
      },
      {
        q: "Existe-t-il un service express ou urgent ?",
        a: "Oui. Nous proposons un service express livré sous 48h et un service urgent livré sous 24h (dans les limites du volume traitable en ce délai). Ces options sont disponibles à la demande lors de votre devis.",
      },
      {
        q: "Comment recevez-je ma traduction terminée ?",
        a: "Vous recevez votre traduction assermentée en version numérique (PDF signé et cacheté) par email dès qu'elle est prête. Si vous avez besoin d'un document original papier (exigé par certaines administrations), nous vous l'envoyons par courrier recommandé.",
      },
    ],
  },
  {
    title: "Documents et langues",
    questions: [
      {
        q: "Quels types de documents pouvez-vous traduire ?",
        a: "Nous traduisons tous types de documents officiels et juridiques : actes d'état civil (naissance, mariage, décès), casiers judiciaires, diplômes et relevés de notes, permis de conduire, jugements et décisions de justice, contrats, actes notariés, statuts de société, brevets, procurations, testaments et documents d'immigration.",
      },
      {
        q: "Dans quelles langues travaillez-vous ?",
        a: "Nos traducteurs assermentés couvrent plus de 30 langues : anglais, espagnol, allemand, italien, portugais, arabe, chinois, russe, turc, japonais, néerlandais, polonais, roumain, coréen, hébreu, grec, et bien d'autres. Consultez notre page Langues pour la liste complète.",
      },
      {
        q: "Mon document est très abîmé ou difficile à lire, pouvez-vous quand même le traduire ?",
        a: "Oui, dans la grande majorité des cas. Nos traducteurs ont l'habitude de travailler avec des documents anciens, endommagés ou de faible qualité. Envoyez-nous votre document et nous vous indiquerons si la traduction est réalisable et dans quel délai.",
      },
      {
        q: "Faut-il envoyer l'original du document ?",
        a: "Non, une copie numérique (scan ou photo nette) est généralement suffisante pour réaliser la traduction. L'original peut être utile pour certaines démarches spécifiques, mais il n'est pas obligatoire dans la plupart des cas.",
      },
    ],
  },
  {
    title: "Procédures spécifiques",
    questions: [
      {
        q: "J'ai besoin d'une traduction assermentée pour l'OFPRA, que faut-il fournir ?",
        a: "L'OFPRA exige des traductions assermentées (officielles) pour tous les documents étrangers présentés à l'appui d'une demande de protection internationale. Il s'agit généralement des actes d'état civil, des documents d'identité et des pièces justificatives. Nos traducteurs maîtrisent les exigences spécifiques de l'OFPRA.",
      },
      {
        q: "Puis-je utiliser votre traduction pour une procédure de naturalisation ?",
        a: "Oui. Pour une demande de naturalisation, la préfecture exige des traductions assermentées de vos actes d'état civil étrangers. Nos traductions sont acceptées par toutes les préfectures françaises.",
      },
      {
        q: "Qu'est-ce qu'une apostille et en ai-je besoin ?",
        a: "L'apostille est une certification officielle apposée sur un document public pour qu'il soit reconnu dans un autre pays partie à la Convention de La Haye. En France, elle est délivrée par les notaires depuis le 1er mai 2025. Si vous devez faire reconnaître un document français à l'étranger ou vice versa, une apostille peut être nécessaire en complément de la traduction assermentée. Nous vous conseillons au cas par cas.",
      },
    ],
  },
];

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: categories.flatMap((cat) =>
      cat.questions.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <PageHero
        image="/images/hero-dossier.webp"
        note={<>Questions fréquentes</>}
        title={<>Toutes les réponses à vos questions sur la traduction juridique</>}
        lead={
          <>
            Devis, délais, documents acceptés, valeur légale… Retrouvez ici les réponses aux
            questions les plus fréquentes sur nos services de traduction assermentée et certifiée.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis gratuit
        </Link>
      </PageHero>

      {/* FAQ categories */}
      <section className="band">
        <div className="wrap">
          <div className="space-y-16 lg:space-y-20">
            {categories.map((category) => (
              <div key={category.title} className="split">
                <div className="sec-head">
                  <h2 className="h2">{category.title}</h2>
                </div>
                <div className="faq">
                  {category.questions.map((faq) => (
                    <details key={faq.q}>
                      <summary className="h3">{faq.q}</summary>
                      <p className="txt">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still have questions */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Votre question n&apos;est pas ici ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Notre équipe répond à toutes vos questions par email ou téléphone, généralement dans
              l&apos;heure.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn-line">
                Nous contacter
              </Link>
              <Link href="/devis" className="btn">
                Demander un devis
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
