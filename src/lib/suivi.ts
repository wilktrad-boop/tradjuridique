type Rybbit = { event: (nom: string, proprietes?: Record<string, string>) => void };

/**
 * Compte une demande dans Rybbit, une fois l'envoi du formulaire réussi.
 * Seuls la page et le type de formulaire sont transmis, jamais ce que la personne a saisi.
 */
export function compterDemande(formulaire: "devis" | "contact") {
  try {
    const { rybbit } = window as Window & { rybbit?: Rybbit };
    rybbit?.event("devis_envoye", { page: window.location.pathname, formulaire });
  } catch {
    // La mesure ne doit jamais gêner l'envoi du formulaire.
  }
}
