"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { compterDemande } from "@/lib/suivi";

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
  "Autre",
];

const typesDocs = [
  "Acte de naissance",
  "Acte de mariage",
  "Permis de conduire",
  "Diplôme / Relevé de notes",
  "Casier judiciaire",
  "Contrat",
  "Statuts de société",
  "Jugement / Décision",
  "Acte notarié",
  "Procuration",
  "Autre document juridique",
];

export default function DevisPage() {
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Reprend les choix faits dans le formulaire de l'accueil (?document=&de=&vers=)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const choix: Record<string, string | null> = {
      type_document: params.get("document"),
      langue_source: params.get("de"),
      langue_cible: params.get("vers"),
    };
    for (const [name, value] of Object.entries(choix)) {
      const field = formRef.current?.elements.namedItem(name);
      if (!value || !(field instanceof HTMLSelectElement)) continue;
      const option = Array.from(field.options).find((o) => o.text === value);
      if (option) field.value = option.value;
    }
  }, []);

  return (
    <>
      <PageHero
        image="/images/hero-bureau.webp"
        title={<>Demandez votre devis gratuit</>}
        lead={
          <>
            Remplissez le formulaire ci-dessous et recevez un devis détaillé pour votre traduction
            juridique sous 2 heures.
          </>
        }
      />

      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Un prix ferme avant la commande</h2>
            <ul className="mt-6">
              {[
                "Devis gratuit et sans engagement",
                "Réponse sous 2 heures",
                "Confidentialité garantie",
              ].map((item) => (
                <li key={item} className="check border-t border-line py-3">
                  <Check aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              Vous préférez en parler ? Appelez le{" "}
              <a href="tel:+33675671260" className="link">
                06 75 67 12 60
              </a>
              .
            </p>
          </div>
          <div className="panel lg:p-10!">
            {submitted ? (
              <div role="status" className="py-6">
                <h2 className="h2">Demande de devis envoyée</h2>
                <p className="txt mt-4">
                  Merci pour votre demande. Notre équipe vous enverra un devis détaillé sous 2
                  heures ouvrables.
                </p>
              </div>
            ) : (
              <form
                ref={formRef}
                action="https://formspree.io/f/maqlnvog"
                method="POST"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setFailed(false);
                  const form = e.currentTarget;
                  try {
                    const res = await fetch(form.action, {
                      method: "POST",
                      body: new FormData(form),
                      headers: { Accept: "application/json" },
                    });
                    if (res.ok) {
                      compterDemande("devis");
                      setSubmitted(true);
                    } else setFailed(true);
                  } catch {
                    setFailed(true);
                  }
                }}
                className="space-y-8"
              >
                <input type="hidden" name="_subject" value="Nouveau devis - ATJ" />
                {/* Honeypot anti-spam Formspree : invisible pour les visiteurs, les robots le remplissent */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ display: "none" }}
                />
                {/* Coordonnées */}
                <div>
                  <h2 className="h3 mb-5">Vos coordonnées</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="nom" className="label">
                        Nom complet *
                      </label>
                      <input
                        id="nom"
                        name="nom"
                        type="text"
                        required
                        className="field"
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="label">
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="field"
                        placeholder="votre@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="telephone" className="label">
                        Téléphone
                      </label>
                      <input
                        id="telephone"
                        name="telephone"
                        type="tel"
                        className="field"
                        placeholder="01 23 45 67 89"
                      />
                    </div>
                    <div>
                      <label htmlFor="societe" className="label">
                        Société / Cabinet
                      </label>
                      <input
                        id="societe"
                        name="societe"
                        type="text"
                        className="field"
                        placeholder="Nom de votre structure"
                      />
                    </div>
                  </div>
                </div>

                {/* Détails traduction */}
                <div>
                  <h2 className="h3 mb-5">Détails de la traduction</h2>
                  <div className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="langue_source" className="label">
                          Langue source *
                        </label>
                        <select id="langue_source" name="langue_source" required className="field">
                          <option value="">Sélectionnez</option>
                          <option value="fr">Français</option>
                          {langues.map((l) => (
                            <option key={l} value={l}>
                              {l}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="langue_cible" className="label">
                          Langue cible *
                        </label>
                        <select id="langue_cible" name="langue_cible" required className="field">
                          <option value="">Sélectionnez</option>
                          <option value="fr">Français</option>
                          {langues.map((l) => (
                            <option key={l} value={l}>
                              {l}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="type_document" className="label">
                        Type de document *
                      </label>
                      <select id="type_document" name="type_document" required className="field">
                        <option value="">Sélectionnez le type de document</option>
                        {typesDocs.map((doc) => (
                          <option key={doc} value={doc}>
                            {doc}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="nombre_pages" className="label">
                          Nombre de pages
                        </label>
                        <input
                          id="nombre_pages"
                          name="nombre_pages"
                          type="number"
                          min="1"
                          className="field"
                          placeholder="Ex: 3"
                        />
                      </div>
                      <div>
                        <label htmlFor="type_traduction" className="label">
                          Type de traduction *
                        </label>
                        <select
                          id="type_traduction"
                          name="type_traduction"
                          required
                          className="field"
                        >
                          <option value="">Sélectionnez</option>
                          <option>Traduction assermentée</option>
                          <option>Traduction certifiée</option>
                          <option>Traduction simple</option>
                          <option>Je ne sais pas (conseillez-moi)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="delai" className="label">
                        Délai souhaité
                      </label>
                      <select id="delai" name="delai" className="field">
                        <option>Standard (5 jours)</option>
                        <option>Express (48h)</option>
                        <option>Urgent (24h)</option>
                        <option>Pas d&apos;urgence</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="informations" className="label">
                        Informations complémentaires
                      </label>
                      <textarea
                        id="informations"
                        name="informations"
                        rows={4}
                        className="field"
                        placeholder="Précisez vos besoins, contexte, délais..."
                      />
                    </div>
                  </div>
                </div>

                {failed && (
                  <p role="alert" className="aside">
                    L&apos;envoi n&apos;a pas abouti. Réessayez, ou écrivez-nous à{" "}
                    <a href="mailto:contact@agence-traduction-juridique.fr" className="link">
                      contact@agence-traduction-juridique.fr
                    </a>
                    .
                  </p>
                )}
                <button type="submit" className="btn w-full cursor-pointer">
                  Recevoir mon devis gratuit
                </button>
                <p className="small">
                  En soumettant ce formulaire, vous acceptez d&apos;être contacté par notre équipe.
                  Vos données sont traitées de manière confidentielle.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
