import type { MetadataRoute } from "next";

const baseUrl = "https://www.agence-traduction-juridique.fr";

// Date de dernière modification réelle du contenu : à mettre à jour quand une page change,
// et à compléter quand une page est ajoutée.
const pages: [path: string, lastModified: string][] = [
  ["", "2026-12-11"],
  ["/traduction-assermentee", "2026-12-11"],
  ["/traduction-certifiee", "2026-12-11"],
  ["/traduction-documents-officiels", "2026-12-11"],
  ["/traduction-particuliers", "2026-12-11"],
  ["/traduction-immigration", "2026-04-15"],
  ["/traduction-juridique-cabinets", "2026-12-11"],
  ["/traduction-entreprise", "2026-12-11"],
  ["/apostille", "2026-12-11"],
  ["/langues", "2026-04-23"],
  ["/traducteur-assermente-paris", "2026-05-13"],
  ["/traducteur-assermente-lyon", "2026-12-11"],
  ["/traducteur-assermente-montpellier", "2026-12-11"],
  ["/tarifs", "2026-12-11"],
  ["/faq", "2026-12-11"],
  ["/devis", "2026-12-07"],
  ["/contact", "2026-12-07"],
  ["/blog", "2026-12-11"],
  ["/blog/prix-traduction-assermentee", "2026-12-11"],
  ["/blog/apostille-traduction-assermentee", "2026-12-11"],
  ["/blog/traducteur-assermente-cour-appel-liste", "2026-12-11"],
  ["/blog/difference-traduction-assermentee-certifiee", "2026-12-11"],
  ["/blog/traduction-acte-de-naissance", "2026-12-11"],
  ["/blog/traduction-assermentee-acte-de-mariage", "2026-12-11"],
  ["/blog/traduction-assermentee-permis-de-conduire", "2026-12-11"],
  ["/blog/traduction-assermentee-releve-de-notes", "2026-12-11"],
  ["/blog/traduction-diplome-etranger", "2026-12-11"],
  ["/blog/traduction-assermentee-anglais", "2026-12-11"],
  ["/blog/traducteur-assermente-comment-devenir", "2026-05-13"],
  ["/blog/traduction-contrat-commercial-international", "2026-04-09"],
  ["/mentions-legales", "2026-04-09"],
  ["/politique-de-confidentialite", "2026-04-09"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, lastModified]) => ({ url: `${baseUrl}${path}`, lastModified }));
}
