"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const documentTypes = [
  "Acte de naissance",
  "Acte de mariage",
  "Diplôme / Relevé de notes",
  "Permis de conduire",
  "Contrat",
  "Statuts de société",
  "Jugement / Décision",
  "Acte notarié",
  "Casier judiciaire",
  "Autre document juridique",
];

const languages = [
  "Français",
  "Anglais",
  "Arabe",
  "Allemand",
  "Espagnol",
  "Italien",
  "Portugais",
  "Russe",
  "Chinois",
  "Japonais",
  "Néerlandais",
  "Polonais",
  "Turc",
  "Roumain",
  "Autre",
];

/** Trois choix, repris dans le formulaire complet de /devis. */
export function HeroForm() {
  const router = useRouter();
  const [docType, setDocType] = useState("");
  const [langFrom, setLangFrom] = useState("");
  const [langTo, setLangTo] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (docType) params.set("document", docType);
    if (langFrom) params.set("de", langFrom);
    if (langTo) params.set("vers", langTo);
    const query = params.toString();
    router.push(query ? `/devis?${query}` : "/devis");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[10px] bg-sheet p-5 text-ink">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label htmlFor="hero-document" className="label">
            Document
          </label>
          <select
            id="hero-document"
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
            className="field"
          >
            <option value="">Choisissez un document</option>
            {documentTypes.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hero-de" className="label">
            De
          </label>
          <select
            id="hero-de"
            value={langFrom}
            onChange={(e) => setLangFrom(e.target.value)}
            className="field"
          >
            <option value="">Langue</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hero-vers" className="label">
            Vers
          </label>
          <select
            id="hero-vers"
            value={langTo}
            onChange={(e) => setLangTo(e.target.value)}
            className="field"
          >
            <option value="">Langue</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button type="submit" className="btn mt-4 w-full cursor-pointer">
        Recevoir mon devis gratuit
      </button>
      <p className="mt-3 text-sm leading-5 text-ink-3">
        Gratuit et sans engagement. Prix ferme avant la commande.
      </p>
    </form>
  );
}
