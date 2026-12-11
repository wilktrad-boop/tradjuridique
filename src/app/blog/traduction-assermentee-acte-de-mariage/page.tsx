import type { Metadata } from "next";
import Link from "next/link";
import { BlogCTA } from "@/components/BlogCTA";
import { Check } from "lucide-react";
import { ArticleHeader } from "@/components/ArticleHeader";
import { ArticleToc } from "@/components/ArticleToc";

export const metadata: Metadata = {
  title: "Traduction assermentée d'un acte de mariage : guide",
  description:
    "Tout savoir sur la traduction assermentée d'un acte de mariage : cas d'usage, quelle version fournir, prix, délais, apostille et FAQ complète.",
  alternates: {
    canonical:
      "https://www.agence-traduction-juridique.fr/blog/traduction-assermentee-acte-de-mariage",
  },
};

const sommaire = [
  {
    id: "dans-quels-cas-faut-il-une-traduction-assermentee-acte-de-ma",
    label: "Dans quels cas faut-il une traduction assermentée d'acte de mariage ?",
  },
  {
    id: "acte-de-mariage-francais-a-etranger-ou-acte-etranger-en-fran",
    label:
      "Acte de mariage français à l'étranger ou acte étranger en France : deux situations distinctes",
  },
  {
    id: "quelle-version-de-acte-de-mariage-faut-il-fournir",
    label: "Quelle version de l'acte de mariage faut-il fournir ?",
  },
  {
    id: "comment-se-deroule-la-traduction-assermentee-un-acte-de-mari",
    label: "Comment se déroule la traduction assermentée d'un acte de mariage ?",
  },
  {
    id: "prix-une-traduction-assermentee-acte-de-mariage",
    label: "Prix d'une traduction assermentée d'acte de mariage",
  },
  {
    id: "faut-il-une-apostille-en-plus-de-la-traduction",
    label: "Faut-il une apostille en plus de la traduction ?",
  },
  { id: "questions-frequentes", label: "Questions fréquentes" },
];

export default function Article() {
  return (
    <article>
      <ArticleHeader
        title={
          <>Traduction assermentée d&apos;un acte de mariage : tout ce qu&apos;il faut savoir</>
        }
        meta="Mis à jour le 11 décembre 2026 · 7 min de lecture"
      />

      <div className="wrap article py-12 lg:py-20">
        <ArticleToc items={sommaire} />
        <div className="article-body">
          <p className="lead">
            L&apos;<strong>acte de mariage</strong>{" "}fait partie des documents d&apos;état civil les
            plus fréquemment soumis à une traduction assermentée. Mariage mixte, regroupement
            familial, naturalisation, déménagement à l&apos;étranger ou succession internationale :
            les situations qui l&apos;imposent sont nombreuses et souvent urgentes. Ce guide vous
            explique exactement ce dont vous avez besoin — sans vous faire perdre de temps.
          </p>

          <h2 id="dans-quels-cas-faut-il-une-traduction-assermentee-acte-de-ma">
            Dans quels cas faut-il une traduction assermentée d&apos;acte de mariage ?
          </h2>
          <p>
            Une traduction assermentée est exigée chaque fois qu&apos;une administration française
            ou étrangère doit vérifier officiellement votre situation matrimoniale. Voici les
            situations les plus courantes :
          </p>
          <ul className="space-y-3">
            {[
              "Mariage en France lorsque l'un des époux est étranger (consultation préalable à la mairie)",
              "Demande de naturalisation ou acquisition de la nationalité française",
              "Demande de titre de séjour ou de regroupement familial",
              "Obtention d'un visa long séjour pour un conjoint étranger",
              "Constitution d'un dossier de succession internationale",
              "Reconnaissance du mariage à l'étranger (expatriation, retraite hors de France)",
              "Démarches consulaires ou ambassadorielles",
              "Changement de nom après mariage auprès d'une administration étrangère",
              "Procédure de divorce devant une juridiction étrangère",
            ].map((item) => (
              <li key={item} className="check">
                <Check aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 id="acte-de-mariage-francais-a-etranger-ou-acte-etranger-en-fran">
            Acte de mariage français à l&apos;étranger ou acte étranger en France : deux situations
            distinctes
          </h2>
          <p>
            C&apos;est un point que beaucoup de demandeurs confondent, et qui peut bloquer un
            dossier entier.
          </p>
          <p>
            <strong>
              Cas 1 — Vous êtes marié en France et vous avez besoin de faire reconnaître ce mariage
              à l&apos;étranger.
            </strong>{" "}
            Votre acte de mariage français doit être traduit par un traducteur assermenté dans la
            langue du pays destinataire. Selon le pays, une apostille délivrée par les notaires peut
            également être nécessaire (voir plus bas).
          </p>
          <p>
            <strong>
              Cas 2 — Vous êtes marié à l&apos;étranger et vous devez faire reconnaître ce mariage
              en France.
            </strong>{" "}
            Votre acte de mariage étranger doit être traduit en français par un traducteur
            assermenté. Selon le pays d&apos;origine du document, une légalisation ou une apostille
            peut être demandée au préalable par l&apos;administration française.
          </p>
          <p>
            Dans les deux cas, la traduction doit être réalisée par un traducteur inscrit sur la
            liste officielle d&apos;une Cour d&apos;appel française. Une traduction faite par un
            traducteur non assermenté — ou pire, par une application en ligne — ne sera pas
            acceptée.
          </p>

          <h2 id="quelle-version-de-acte-de-mariage-faut-il-fournir">
            Quelle version de l&apos;acte de mariage faut-il fournir ?
          </h2>
          <p>
            En France, l&apos;acte de mariage existe en deux versions : la{" "}
            <strong>copie intégrale</strong>{" "}et l&apos;
            <strong>extrait avec ou sans filiation</strong>. La grande majorité des administrations
            — préfectures, consulats, notaires — exigent la <strong>copie intégrale</strong>, qui
            reprend toutes les mentions en marge (divorce, séparation de corps, changement de régime
            matrimonial, etc.).
          </p>
          <p>
            Vérifiez toujours auprès de l&apos;organisme destinataire la version exacte qu&apos;il
            accepte avant de commander votre traduction. Fournir l&apos;extrait alors que la copie
            intégrale est requise entraîne systématiquement un rejet du dossier.
          </p>
          <div className="aside my-8!">
            <p>
              <strong>Fraîcheur du document :</strong>{" "}certaines administrations exigent un acte de
              mariage datant de moins de 3 à 6 mois. Vérifiez ce délai avant de demander l&apos;acte
              en mairie — si l&apos;acte est trop ancien, vous devrez en redemander un et refaire la
              traduction.
            </p>
          </div>

          <h2 id="comment-se-deroule-la-traduction-assermentee-un-acte-de-mari">
            Comment se déroule la traduction assermentée d&apos;un acte de mariage ?
          </h2>
          <p>La procédure est simple et peut se faire entièrement à distance :</p>
          <ol className="space-y-3">
            <li>
              <strong>1. Envoi du document.</strong>{" "}Transmettez une copie scannée ou une photo
              lisible de votre acte de mariage. Pas besoin d&apos;envoyer l&apos;original à ce
              stade.
            </li>
            <li>
              <strong>2. Devis gratuit.</strong>{" "}Nous vous retournons un devis précis sous quelques
              heures, sans engagement.
            </li>
            <li>
              <strong>3. Traduction par un traducteur assermenté.</strong>{" "}Le traducteur retranscrit
              intégralement le document — y compris toutes les mentions marginales — en respectant
              fidèlement la mise en page originale. Il appose son cachet officiel et sa signature,
              qui confèrent à la traduction sa valeur légale.
            </li>
            <li>
              <strong>4. Livraison.</strong>{" "}Vous recevez la traduction en PDF par email, et par
              courrier postal si l&apos;original papier est requis.
            </li>
          </ol>

          <h2 id="prix-une-traduction-assermentee-acte-de-mariage">
            Prix d&apos;une traduction assermentée d&apos;acte de mariage
          </h2>
          <p>
            Le prix est établi <strong>sur devis</strong>. Il dépend de la langue, de la longueur de
            l&apos;acte (extrait ou copie intégrale), du nombre de mentions marginales et du délai
            souhaité. Les langues pour lesquelles les traducteurs assermentés sont peu nombreux
            reviennent en général plus cher que les langues européennes courantes (anglais,
            espagnol, italien, portugais, allemand).
          </p>
          <p>
            Le délai standard est de <strong>2 à 3 jours ouvrables</strong>. Une option express sous
            24h est disponible si votre dossier est urgent.
          </p>

          <h2 id="faut-il-une-apostille-en-plus-de-la-traduction">
            Faut-il une apostille en plus de la traduction ?
          </h2>
          <p>
            L&apos;apostille et la traduction assermentée sont deux démarches distinctes et
            complémentaires. L&apos;apostille est un cachet officiel apposé, en France, par les
            notaires sur l&apos;<em>original</em>{" "}du document ; elle certifie l&apos;authenticité de
            la signature de l&apos;officier d&apos;état civil. La traduction assermentée, elle,
            certifie la fidélité de la traduction au document original.
          </p>
          <p>
            Si le pays destinataire est partie à la <strong>Convention de La Haye de 1961</strong>{" "}
            (130 parties), l&apos;apostille suffit à attester l&apos;authenticité du document. Pour
            les autres pays, une légalisation peut être requise à la place. Dans l&apos;Union
            européenne, les actes d&apos;état civil circulent sans apostille.
          </p>
          <p>
            Demandez systématiquement à l&apos;administration destinataire si elle exige
            l&apos;apostille, la traduction, ou les deux. Dans le doute, mieux vaut prévoir les deux
            dès le départ pour éviter un aller-retour.
          </p>

          <div className="my-12! border-t border-line-2 pt-6">
            <p className="note mb-3">À lire aussi — Documents d&apos;état civil</p>
            <ul className="space-y-3">
              <li>
                <Link href="/blog/traduction-acte-de-naissance">
                  Traduction assermentée d&apos;un acte de naissance
                </Link>
              </li>
              <li>
                <Link href="/blog/apostille-traduction-assermentee">
                  Apostille et traduction assermentée : guide pratique
                </Link>
              </li>
              <li>
                <Link href="/traduction-documents-officiels">
                  Tous nos services de traduction de documents officiels
                </Link>
              </li>
              <li>
                <Link href="/traduction-particuliers">
                  Traduction assermentée pour les particuliers
                </Link>
              </li>
            </ul>
          </div>

          <BlogCTA />

          <h2 id="questions-frequentes">Questions fréquentes</h2>

          <h3>Un notaire peut-il traduire un acte de mariage ?</h3>
          <p>
            Non. Un notaire n&apos;est pas habilité à produire une traduction assermentée. Seul un
            traducteur expert inscrit sur la liste officielle d&apos;une Cour d&apos;appel française
            dispose de cette habilitation. Certains notaires proposent de faire appel à des
            traducteurs pour leurs clients, mais la traduction reste le fait du traducteur
            assermenté, pas du notaire.
          </p>

          <h3>
            Faut-il une traduction assermentée pour se marier en France avec une personne étrangère ?
          </h3>
          <p>
            Oui, si votre futur conjoint dispose d&apos;un acte de naissance ou d&apos;autres
            documents d&apos;état civil dans une langue étrangère, la mairie exigera leur traduction
            par un traducteur assermenté avant de publier les bans. En cas de mariage à
            l&apos;étranger d&apos;un ressortissant français, le consulat français pourra également
            demander la traduction de documents étrangers.
          </p>

          <h3>La traduction assermentée est-elle reconnue dans tous les pays ?</h3>
          <p>
            Une traduction réalisée par un traducteur assermenté auprès d&apos;une Cour d&apos;appel
            française est reconnue par les administrations françaises et généralement acceptée par
            les autorités étrangères qui la demandent. Cependant, certains pays exigent que la
            traduction soit réalisée par un traducteur local agréé par leurs propres autorités.
            Renseignez-vous toujours auprès de l&apos;administration du pays destinataire avant de
            commander.
          </p>

          <h3>Peut-on envoyer une copie numérique de l&apos;acte ?</h3>
          <p>
            Oui. Un scan ou une photo de bonne qualité suffit pour la réalisation de la traduction.
            La traduction assermentée finale vous sera délivrée en version numérique (PDF signé et
            cacheté). Si l&apos;administration destinataire exige un original papier, nous vous
            envoyons la version imprimée par courrier.
          </p>

          <h3>
            Quelle est la durée de validité d&apos;une traduction assermentée d&apos;acte de mariage ?
          </h3>
          <p>
            La traduction assermentée elle-même n&apos;a pas de date d&apos;expiration. En revanche,
            certaines administrations exigent que <em>l&apos;acte original</em>{" "}soit récent (3 à 6
            mois). Si vous devez renouveler l&apos;acte, la traduction devra l&apos;être aussi.
            Conservez toujours votre traduction : elle peut vous resservir pour des démarches
            ultérieures si l&apos;acte original reste le même.
          </p>

          <h3>Quel est le délai pour obtenir une traduction urgente ?</h3>
          <p>
            Nous proposons un service express avec livraison sous <strong>24 heures</strong>{" "}pour
            les actes de mariage standard. Pour les dossiers très urgents, contactez-nous
            directement par téléphone ou email pour que nous évaluions la faisabilité selon la
            langue et la disponibilité du traducteur.
          </p>
        </div>
      </div>
    </article>
  );
}
