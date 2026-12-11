import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description:
    "Mentions légales du site agence-traduction-juridique.fr - ATJ, Agence de Traduction Juridique.",
  alternates: { canonical: "https://www.agence-traduction-juridique.fr/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <header className="border-b border-line bg-sheet">
        <div className="wrap py-10 lg:py-16">
          <h1 className="h1">Mentions légales</h1>
        </div>
      </header>

      <div className="wrap py-12 lg:py-20">
        <div className="article-body">
          <h2>1. Éditeur du site</h2>
          <p>
            Le site <strong>agence-traduction-juridique.fr</strong>{" "}est édité par :<br />
            <strong>ATJ — Agence de Traduction Juridique</strong>
            <br />
            Adresse : Paris, France
            <br />
            Téléphone : <a href="tel:+33675671260">06 75 67 12 60</a>
            <br />
            Email :{" "}
            <a href="mailto:contact@agence-traduction-juridique.fr">
              contact@agence-traduction-juridique.fr
            </a>
          </p>

          <h2>2. Directeur de la publication</h2>
          <p>
            Le directeur de la publication est le représentant légal de ATJ — Agence de Traduction
            Juridique.
          </p>

          <h2>3. Hébergement</h2>
          <p>
            Le site est hébergé par :<br />
            <strong>Vercel Inc.</strong>
            <br />
            440 N Barranca Ave #4133, Covina, CA 91723, États-Unis
            <br />
            Site web : vercel.com
          </p>

          <h2>4. Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble du contenu du site agence-traduction-juridique.fr (textes, images,
            graphismes, logo, icônes, etc.) est la propriété exclusive de ATJ — Agence de Traduction
            Juridique, sauf mention contraire. Toute reproduction, représentation, modification,
            publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen
            ou le procédé utilisé, est interdite sans l&apos;autorisation écrite préalable de ATJ.
          </p>

          <h2>5. Limitation de responsabilité</h2>
          <p>
            ATJ — Agence de Traduction Juridique s&apos;efforce de fournir sur le site des
            informations aussi précises que possible. Toutefois, ATJ ne pourra être tenue
            responsable des omissions, des inexactitudes et des carences dans la mise à jour,
            qu&apos;elles soient de son fait ou du fait des tiers partenaires qui lui fournissent
            ces informations.
          </p>
          <p>
            Toutes les informations indiquées sur le site sont données à titre indicatif et sont
            susceptibles d&apos;évoluer. Les informations contenues sur le site ne sont pas
            contractuelles.
          </p>

          <h2>6. Liens hypertextes</h2>
          <p>
            Le site agence-traduction-juridique.fr peut contenir des liens hypertextes vers
            d&apos;autres sites. Cependant, ATJ n&apos;a pas la possibilité de vérifier le contenu
            des sites ainsi visités et n&apos;assumera en conséquence aucune responsabilité de ce
            fait.
          </p>

          <h2>7. Droit applicable</h2>
          <p>
            Tout litige en relation avec l&apos;utilisation du site agence-traduction-juridique.fr
            est soumis au droit français. L&apos;utilisateur du site reconnaît la compétence
            exclusive des tribunaux compétents de Paris.
          </p>

          <h2>8. Contact</h2>
          <p>
            Pour toute question relative aux mentions légales du site, vous pouvez nous contacter :
            <br />
            Email :{" "}
            <a href="mailto:contact@agence-traduction-juridique.fr">
              contact@agence-traduction-juridique.fr
            </a>
            <br />
            Téléphone : <a href="tel:+33675671260">06 75 67 12 60</a>
          </p>
        </div>
      </div>
    </>
  );
}
