import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Traducteur assermenté à Lyon : traduction officielle",
  description:
    "Traducteur assermenté à Lyon inscrit près la Cour d'appel de Lyon. Traduction officielle pour préfecture du Rhône, tribunal, OFPRA. Devis gratuit, délai 48h.",
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr/traducteur-assermente-lyon",
  },
};

const features = [
  {
    title: "Inscrits près la Cour d'appel de Lyon",
    description:
      "Nos traducteurs lyonnais figurent sur la liste officielle des experts judiciaires de la Cour d'appel de Lyon, dont le ressort couvre l'Ain, la Loire et le Rhône. Leurs traductions sont valables partout en France.",
  },
  {
    title: "Livraison express",
    description:
      "Réponse sous 2h, livraison numérique sous 24 à 48h. Service urgent disponible pour les dossiers pressés.",
  },
  {
    title: "Traductions reconnues",
    description:
      "Acceptées par la préfecture du Rhône, le Tribunal judiciaire de Lyon, l'antenne OFPRA, les consulats lyonnais et toutes les administrations de la région.",
  },
  {
    title: "Couverture Auvergne-Rhône-Alpes",
    description:
      "Lyon et toute la région : Rhône, Isère, Ain, Loire, Savoie, Haute-Savoie, Ardèche, Drôme, Puy-de-Dôme, Allier, Haute-Loire, Cantal.",
  },
  {
    title: "30+ langues disponibles",
    description:
      "Arabe, anglais, espagnol, portugais, turc, roumain, chinois, russe et bien d'autres — toutes les langues présentes dans la région lyonnaise.",
  },
  {
    title: "Confidentialité garantie",
    description:
      "Vos documents personnels sont traités sous strict secret professionnel. Aucun document n'est partagé avec des tiers.",
  },
];

const administrations = [
  "Préfecture du Rhône (69)",
  "Préfecture de l'Isère (38)",
  "Préfecture de l'Ain (01)",
  "Préfecture de la Loire (42)",
  "Tribunal judiciaire de Lyon",
  "Cour d'appel de Lyon",
  "Tribunal judiciaire de Grenoble",
  "OFPRA (correspondances régionales)",
  "Consulats à Lyon",
  "Universités lyonnaises (Lyon 1, 2, 3)",
  "Notaires et huissiers (Lyon)",
  "Mairies de Lyon (1er–9e)",
];

const zones = [
  "Lyon 1er–6e (Centre)",
  "Lyon 7e–9e (Périphérie)",
  "Villeurbanne",
  "Bron",
  "Vénissieux",
  "Caluire-et-Cuire",
  "Écully",
  "Tassin-la-Demi-Lune",
  "Saint-Priest",
  "Grenoble",
  "Saint-Étienne",
  "Bourg-en-Bresse",
  "Chambéry",
  "Annecy",
  "Valence",
];

export default function TraducteurLyonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "ATJ - Agence de Traduction Juridique Lyon",
            "@id": "https://www.agence-traduction-juridique.fr",
            url: "https://www.agence-traduction-juridique.fr",
            description:
              "Traducteurs assermentés à Lyon inscrits près la Cour d'appel de Lyon. Traduction officielle pour préfecture du Rhône, tribunal, OFPRA.",
            areaServed: [
              { "@type": "City", name: "Lyon" },
              { "@type": "AdministrativeArea", name: "Auvergne-Rhône-Alpes" },
            ],
            serviceType: "Traduction assermentée",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Lyon",
              addressRegion: "Auvergne-Rhône-Alpes",
              addressCountry: "FR",
            },
          }),
        }}
      />

      {/* Hero */}
      <PageHero
        image="/images/hero-bureau.webp"
        note={<>Lyon &amp; Auvergne-Rhône-Alpes</>}
        title={<>Traducteur assermenté à Lyon — inscrit près la Cour d&apos;appel</>}
        lead={
          <>
            Nos traducteurs assermentés lyonnais réalisent vos traductions officielles pour toutes
            vos démarches en Auvergne-Rhône-Alpes : préfecture du Rhône, tribunal, OFPRA, consulat.
            Devis gratuit, réponse sous 2h.
          </>
        }
      >
        <Link href="/devis" className="btn">
          Demander un devis gratuit
        </Link>
        <Link href="/contact" className="btn btn-line">
          Nous contacter
        </Link>
      </PageHero>

      {/* Trust strip */}
      <div className="border-b border-line bg-sheet">
        <ul className="wrap grid gap-x-8 gap-y-2 py-5 text-[15px] leading-6 text-ink-2 sm:grid-cols-2 lg:flex lg:justify-between">
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Inscrits Cour d&apos;appel de Lyon
          </li>
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Acceptés préfecture du Rhône
          </li>
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Devis gratuit sous 2h
          </li>
          <li className="check text-[15px]!">
            <Check aria-hidden />
            Livraison sous 24–48h
          </li>
        </ul>
      </div>

      {/* Features */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Votre traducteur assermenté à Lyon</h2>
            <p className="txt">
              Un service reconnu par toutes les administrations lyonnaises et rhônalpines, avec la
              réactivité que vos démarches exigent.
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

      {/* Administrations */}
      <section className="band band-sheet">
        <div className="wrap">
          <div className="split">
            <div className="sec-head">
              <h2 className="h2">Administrations acceptant nos traductions</h2>
              <p className="txt">
                Nos traductions assermentées sont reconnues par l&apos;ensemble des administrations
                de la région Auvergne-Rhône-Alpes et des organismes officiels lyonnais.
              </p>
              <Link href="/traduction-assermentee" className="link">
                En savoir plus sur la traduction assermentée
              </Link>
            </div>
            <div className="checks">
              {administrations.map((admin) => (
                <div key={admin} className="check text-ink!">
                  {admin}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Zones */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Zones desservies</h2>
            <p className="txt">
              Nous intervenons dans tout Lyon et la région Auvergne-Rhône-Alpes. Livraison numérique
              partout, remise en main propre sur rendez-vous à Lyon.
            </p>
          </div>
          <div className="checks">
            {zones.map((zone) => (
              <div key={zone} className="check text-ink!">
                {zone}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band band-sheet">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Questions fréquentes</h2>
          </div>
          <div className="faq">
            {[
              {
                q: "Comment trouver un traducteur assermenté à Lyon ?",
                a: "Un traducteur assermenté à Lyon doit être inscrit sur la liste des experts judiciaires de la Cour d'appel de Lyon. Vous pouvez consulter cette liste sur le site de la Cour d'appel de Lyon ou passer par ATJ, dont tous les traducteurs lyonnais y figurent.",
              },
              {
                q: "La préfecture du Rhône accepte-t-elle vos traductions ?",
                a: "Oui. Nos traductions sont acceptées par la préfecture du Rhône (69) et toutes les préfectures de la région Auvergne-Rhône-Alpes, ainsi que par les sous-préfectures et mairies habilitées.",
              },
              {
                q: "Faut-il se déplacer pour obtenir une traduction assermentée à Lyon ?",
                a: "Non. Envoyez-nous une copie numérique (scan ou photo) de votre document par email ou via notre formulaire en ligne. Vous recevez votre traduction assermentée en PDF signé et cacheté. La remise en main propre est possible sur rendez-vous pour les clients lyonnais.",
              },
              {
                q: "Quel est le délai pour une traduction assermentée à Lyon ?",
                a: "Le délai standard est de 2 à 3 jours ouvrables pour les documents courants. Service express sous 48h et urgent sous 24h disponibles pour les dossiers pressés.",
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
              Voir toutes nos questions fréquentes
            </Link>
          </div>
        </div>
      </section>

      {/* Autres villes */}
      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Nos services dans d&apos;autres villes</h2>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/traducteur-assermente-paris" className="link">
              Paris &amp; IDF
            </Link>
            <Link href="/traducteur-assermente-montpellier" className="link">
              Montpellier &amp; Occitanie
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band band-tint">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Besoin d&apos;un traducteur assermenté à Lyon ?</h2>
          </div>
          <div>
            <p className="mb-8 max-w-[620px] text-lg leading-[30px] text-ink-2">
              Envoyez-nous votre document et recevez un devis gratuit sous 2h. Nos traducteurs
              assermentés lyonnais sont disponibles 6j/7.
            </p>
            <div className="actions">
              <Link href="/devis" className="btn">
                Demander un devis gratuit
              </Link>
              <Link href="/contact" className="btn btn-line">
                {" "}
                Nous écrire
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
