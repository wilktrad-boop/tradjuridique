import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { HeroForm } from "@/components/HeroForm";
import { Specimen } from "@/components/Specimen";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agence de traduction juridique et assermentée à Paris | ATJ",
  description:
    "ATJ, agence de traduction juridique à Paris. Traducteurs assermentés près la Cour d'appel. Traduction certifiée de contrats, actes notariés, documents officiels en 30+ langues. Devis gratuit.",
  alternates: { canonical: "https://www.agence-traduction-juridique.fr" },
};

const services = [
  {
    title: "Traduction assermentée",
    description:
      "Réalisée par un traducteur inscrit près une cour d'appel. C'est celle que demandent les préfectures, les tribunaux et l'OFPRA.",
    href: "/traduction-assermentee",
  },
  {
    title: "Traduction certifiée",
    description:
      "Accompagnée d'une attestation de conformité signée par le traducteur. Pour les universités, les employeurs et les usages privés.",
    href: "/traduction-certifiee",
  },
  {
    title: "Documents officiels",
    description:
      "Actes de naissance, permis de conduire, diplômes, jugements, contrats et actes notariés.",
    href: "/traduction-documents-officiels",
  },
];

const trustSignals = [
  "Traducteurs assermentés près la Cour d'appel",
  "Valeur légale reconnue en France et à l'étranger",
  "Confidentialité absolue de vos documents",
  "Livraison express possible sous 24h",
  "Devis gratuit et sans engagement",
  "Service client disponible 6j/7",
];

const documents = [
  "Actes de naissance",
  "Actes de mariage",
  "Diplômes et relevés de notes",
  "Permis de conduire",
  "Casiers judiciaires",
  "Contrats commerciaux",
  "Statuts de société & Kbis",
  "Jugements et décisions",
  "Testaments",
  "Procurations",
  "Brevets",
  "Actes notariés",
];

const testimonials = [
  {
    name: "Maître Sophie L.",
    role: "Avocate, Cabinet Parisien",
    content:
      "Un service irréprochable. Les traductions sont toujours précises et livrées dans les délais. ATJ est devenu notre partenaire privilégié pour toutes nos traductions juridiques.",
  },
  {
    name: "Pierre M.",
    role: "Directeur Juridique, Groupe International",
    content:
      "Nous travaillons avec ATJ depuis 3 ans pour nos contrats internationaux. La qualité de la traduction juridique est exceptionnelle et le vocabulaire juridique est toujours maîtrisé.",
  },
  {
    name: "Claire D.",
    role: "Notaire",
    content:
      "Pour la traduction de mes actes notariés, je fais confiance à ATJ. La rigueur et le professionnalisme de leurs traducteurs assermentés sont remarquables.",
  },
];

const profils = [
  {
    href: "/traduction-particuliers",
    label: "Particuliers",
    title: "Documents personnels",
    desc: "Actes d'état civil, diplômes, permis, jugements : la traduction assermentée de vos documents, du devis à la livraison.",
  },
  {
    href: "/traduction-immigration",
    label: "Immigration",
    title: "Démarches d'immigration",
    desc: "Visa, titre de séjour, naturalisation, OFPRA, préfecture. Toutes vos traductions pour les démarches administratives.",
  },
  {
    href: "/traduction-juridique-cabinets",
    label: "Professionnels du droit",
    title: "Cabinets d'avocats & notaires",
    desc: "Confidentialité absolue, délais prioritaires, interlocuteur dédié et devis sur mesure pour les professionnels du droit.",
  },
  {
    href: "/traduction-entreprise",
    label: "Entreprises",
    title: "Entreprises & organisations",
    desc: "Contrats internationaux, RH, conformité, propriété intellectuelle. Devis adapté aux volumes et glossaires maison.",
  },
  {
    href: "/apostille",
    label: "International",
    title: "Apostille & légalisation",
    desc: "Faire reconnaître un document officiel à l'étranger : comprendre l'apostille et la combiner avec une traduction.",
  },
  {
    href: "/traducteur-assermente-paris",
    label: "Local",
    title: "Traducteur assermenté à Paris",
    desc: "Inscrits près la Cour d'appel de Paris, acceptés par toutes les préfectures d'Île-de-France.",
  },
  {
    href: "/langues",
    label: "Langues",
    title: "Plus de 30 langues",
    desc: "Anglais, espagnol, portugais, arabe, chinois, russe… Consultez les langues couvertes par nos traducteurs.",
  },
  {
    href: "/blog",
    label: "Guides",
    title: "Nos guides pratiques",
    desc: "Acte de naissance, permis, diplôme, mariage : les démarches expliquées document par document.",
  },
  {
    href: "/faq",
    label: "Aide",
    title: "Questions fréquentes",
    desc: "Devis, délais, valeur légale, documents acceptés… toutes les réponses à vos questions sur la traduction assermentée.",
  },
];

const langues = [
  "Anglais",
  "Espagnol",
  "Allemand",
  "Italien",
  "Portugais",
  "Arabe",
  "Chinois",
  "Russe",
  "Turc",
  "Japonais",
  "Néerlandais",
  "Polonais",
  "Roumain",
  "Coréen",
  "Hébreu",
];

const guides = [
  {
    href: "/blog/difference-traduction-assermentee-certifiee",
    title: "Assermentée ou certifiée : quelle différence ?",
    desc: "Comprendre les deux types de traduction pour ne pas se tromper de service.",
  },
  {
    href: "/blog/traducteur-assermente-cour-appel-liste",
    title: "Listes officielles des traducteurs assermentés",
    desc: "Comment trouver et vérifier un traducteur inscrit auprès d'une Cour d'appel.",
  },
  {
    href: "/blog/prix-traduction-assermentee",
    title: "Prix d'une traduction assermentée",
    desc: "Ce qui fait varier le devis et comment comparer deux propositions.",
  },
];

const faq = [
  {
    q: "Quelle est la différence entre traduction assermentée et certifiée ?",
    a: "La traduction assermentée est réalisée par un traducteur inscrit sur la liste des experts judiciaires d'une Cour d'appel et obligatoire pour les administrations françaises (préfecture, OFPRA, tribunal). La traduction certifiée est une traduction accompagnée d'une attestation de conformité, suffisante pour des usages privés ou certains organismes étrangers.",
  },
  {
    q: "Combien coûte une traduction assermentée ?",
    a: "Le prix est établi sur devis : il dépend de la langue, du type de document, du volume et du délai. Un devis gratuit et précis est disponible en ligne sous 2 heures.",
  },
  {
    q: "Quel est le délai pour obtenir une traduction assermentée ?",
    a: "Le délai standard est de 5 jours ouvrables. Nous proposons aussi un service express en 48 h et un service urgent en 24 h pour les démarches prioritaires.",
  },
  {
    q: "Mes documents sont-ils traités de manière confidentielle ?",
    a: "Oui. Tous vos documents sont traités avec une confidentialité stricte. Ils ne sont jamais partagés avec des tiers et sont supprimés après livraison de la traduction.",
  },
  {
    q: "Faut-il envoyer les documents originaux ?",
    a: "Non, dans la plupart des cas. Une copie numérique (scan ou photo) suffit pour réaliser la traduction. Les originaux ne sont nécessaires que si l'administration destinataire l'exige explicitement.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "ATJ - Agence de Traduction Juridique",
            description:
              "Cabinet de traduction juridique à Paris. Traducteurs assermentés, traductions certifiées conformes de documents officiels.",
            url: "https://www.agence-traduction-juridique.fr",
            telephone: "+33675671260",
            email: "contact@agence-traduction-juridique.fr",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Paris",
              addressCountry: "FR",
            },
            areaServed: "FR",
            serviceType: ["Traduction juridique", "Traduction assermentée", "Traduction certifiée"],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Quelle est la différence entre traduction assermentée et certifiée ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "La traduction assermentée est réalisée par un traducteur inscrit sur la liste des experts judiciaires d'une Cour d'appel et obligatoire pour les administrations françaises. La traduction certifiée est une attestation de conformité, suffisante pour des usages privés ou certains organismes étrangers.",
                },
              },
              {
                "@type": "Question",
                name: "Combien coûte une traduction assermentée ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Le prix est établi sur devis : il dépend de la langue, du type de document, du volume et du délai. Un devis gratuit est disponible en ligne sous 2 heures.",
                },
              },
              {
                "@type": "Question",
                name: "Quel est le délai pour obtenir une traduction assermentée ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Le délai standard est de 5 jours ouvrables. Un service express en 48 h et un service urgent en 24 h sont également disponibles.",
                },
              },
              {
                "@type": "Question",
                name: "Mes documents sont-ils traités de manière confidentielle ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Oui. Tous les documents sont traités avec une confidentialité stricte, ne sont jamais partagés avec des tiers et sont supprimés après livraison.",
                },
              },
              {
                "@type": "Question",
                name: "Faut-il envoyer les documents originaux ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Non, dans la plupart des cas. Une copie numérique (scan ou photo) suffit. Les originaux ne sont nécessaires que si l'administration destinataire l'exige.",
                },
              },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="on-dark relative overflow-hidden bg-night text-white">
        <Image
          src="/images/hero-bureau.webp"
          alt=""
          fill
          sizes="100vw"
          preload
          className="object-cover object-[70%_60%] saturate-[.55] lg:object-[center_62%]"
        />
        <div className="absolute inset-0 bg-night/84 lg:bg-transparent lg:bg-linear-to-r lg:from-night/95 lg:via-night/80 lg:to-night/40" />
        <div className="wrap relative py-12 lg:py-20">
          <div className="max-w-[600px]">
            <h1>
              <span className="mb-3 block text-[17px] leading-6 text-[#b9c8ea]">
                Agence de traduction juridique et assermentée
              </span>
              <span className="block text-[38px] leading-11 tracking-[-0.02em] lg:text-[56px] lg:leading-[62px]">
                Vos actes, jugements et contrats traduits avec valeur officielle
              </span>
            </h1>
            <p className="mt-5 mb-8 max-w-[500px] text-[17px] leading-[27px] text-[#d3dbe8] lg:text-[19px] lg:leading-[30px]">
              Par des traducteurs assermentés, inscrits près une cour d&apos;appel, en plus de 30
              langues. Un scan suffit pour recevoir votre devis.
            </p>
            <HeroForm />
          </div>
        </div>
      </section>

      {/* Exemple */}
      <section className="band">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-[88px]">
          <div>
            <p className="note mb-2">Un exemple</p>
            <h2 className="h2">Chaque mention de l&apos;original, traduite et tamponnée</h2>
            <p className="mt-6 text-lg leading-[30px] text-ink-2">
              Le traducteur reprend tout le document : champs, mentions en marge, cachets. Il
              numérote la traduction avec l&apos;original et y appose son tampon et sa signature.
            </p>
            <p className="mt-4 text-lg leading-[30px] text-ink-2">
              C&apos;est ce qui lui donne sa valeur devant une préfecture, un tribunal ou un
              consulat.
            </p>
          </div>
          <Specimen />
        </div>
      </section>

      {/* Services */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Nos services de traduction juridique</h2>
            <p>Assermentée ou certifiée : la bonne traduction pour votre démarche.</p>
          </div>
          <div>
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="item md:grid md:grid-cols-[240px_1fr] md:gap-8 md:pb-6"
              >
                <h3 className="h3">{service.title}</h3>
                <p className="txt md:mt-0!">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Profils */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Une solution pour chaque besoin</h2>
            <p>
              Particuliers, professionnels du droit ou entreprises : nous avons un service adapté à
              votre situation.
            </p>
          </div>
          <div className="items">
            {profils.map((item) => (
              <Link key={item.href} href={item.href} className="item">
                <span className="note">{item.label}</span>
                <h3 className="h3">{item.title}</h3>
                <p className="txt">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi ATJ */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Pourquoi choisir ATJ pour vos traductions juridiques ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[700px] text-lg leading-[30px] text-ink-2">
              Notre cabinet de traduction juridique réunit des traducteurs assermentés et
              spécialistes du droit. Nous garantissons des traductions d&apos;une précision
              irréprochable, avec la valeur légale requise pour toutes vos démarches.
            </p>
            <ul className="checks">
              {trustSignals.map((signal) => (
                <li key={signal} className="check">
                  <Check aria-hidden />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
            <div className="actions mt-8">
              <Link href="/devis" className="btn">
                Obtenir un devis gratuit
              </Link>
              <Link href="/tarifs" className="btn btn-line">
                Comprendre le prix
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Documents que nous traduisons</h2>
            <p>
              Nous assurons la traduction assermentée et certifiée de tous types de documents
              officiels et juridiques.
            </p>
            <Link href="/traduction-documents-officiels" className="link">
              Voir tous les documents
            </Link>
          </div>
          <ul className="checks">
            {documents.map((doc) => (
              <li key={doc} className="check text-ink!">
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Temoignages */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">La confiance de nos clients</h2>
            <p>
              Avocats, notaires, entreprises&hellip; ils nous font confiance pour leurs traductions
              juridiques.
            </p>
          </div>
          <div>
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="item">
                <blockquote className="max-w-[720px] font-heading text-lg leading-[30px]">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>
                <figcaption className="small mt-3">
                  {testimonial.name}, {testimonial.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Langues */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Traduction juridique en plus de 30 langues</h2>
            <p>
              Nos traducteurs assermentés couvrent les principales combinaisons linguistiques pour
              vos documents juridiques.
            </p>
            <Link href="/langues" className="link">
              Voir toutes les langues disponibles
            </Link>
          </div>
          <ul className="checks grid-cols-2 gap-x-6! lg:grid-cols-3!">
            {langues.map((lang) => (
              <li key={lang} className="check text-ink!">
                Français ↔ {lang}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Guides */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Nos guides pratiques</h2>
            <p>Tout ce que vous devez savoir sur la traduction juridique assermentée.</p>
            <Link href="/blog" className="link">
              Voir tous les guides
            </Link>
          </div>
          <div>
            {guides.map((article) => (
              <Link key={article.href} href={article.href} className="item">
                <h3 className="h3">{article.title}</h3>
                <p className="txt">{article.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Questions fréquentes</h2>
            <p>Tout ce que vous devez savoir avant de faire traduire un document juridique.</p>
            <Link href="/faq" className="link">
              Voir toutes les questions fréquentes
            </Link>
          </div>
          <div className="faq">
            {faq.map((item) => (
              <details key={item.q}>
                <summary className="h3">{item.q}</summary>
                <p className="txt">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Besoin d&apos;une traduction juridique ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Obtenez un devis gratuit et sans engagement en quelques minutes. Nos traducteurs
              assermentés sont à votre service.
            </p>
            <div className="actions">
              <Link href="/devis" className="btn">
                Devis gratuit en ligne
              </Link>
              <Link href="/contact" className="btn btn-line">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
