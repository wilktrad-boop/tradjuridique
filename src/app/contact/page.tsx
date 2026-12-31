"use client";

import { PageHero } from "@/components/PageHero";
import { useState } from "react";
import { compterDemande } from "@/lib/suivi";

const contactInfo = [
  {
    title: "Email",
    value: "contact@agence-traduction-juridique.fr",
    href: "mailto:contact@agence-traduction-juridique.fr",
  },
  {
    title: "Téléphone",
    value: "06 75 67 12 60",
    href: "tel:+33675671260",
  },
  {
    title: "Adresse",
    value: "Paris, France",
    href: null,
  },
  {
    title: "Horaires",
    value: "Lun-Sam : 9h-18h",
    href: null,
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <>
      <PageHero
        image="/images/contact-office.webp"
        title={<>Contactez-nous</>}
        lead={
          <>
            Une question sur nos services de traduction juridique à Paris ? Notre cabinet est à
            votre disposition pour vous accompagner dans toutes vos démarches.
          </>
        }
      />

      <section className="band">
        <div className="wrap split">
          <div className="sec-head">
            <h2 className="h2">Nos coordonnées</h2>
            <dl className="mt-6">
              {contactInfo.map((info) => (
                <div key={info.title} className="border-t border-line-2 py-4">
                  <dt className="small">{info.title}</dt>
                  <dd>
                    {info.href ? (
                      <a href={info.href} className="link wrap-anywhere">
                        {info.value}
                      </a>
                    ) : (
                      info.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="panel lg:p-10!">
            <h2 className="h2 mb-6">Envoyez-nous un message</h2>
            {submitted ? (
              <div role="status">
                <p className="h3 font-heading">Message envoyé</p>
                <p className="txt mt-2">Notre équipe vous répondra dans les plus brefs délais.</p>
              </div>
            ) : (
              <form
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
                      compterDemande("contact");
                      setSubmitted(true);
                    } else setFailed(true);
                  } catch {
                    setFailed(true);
                  }
                }}
                className="space-y-6"
              >
                <input type="hidden" name="_subject" value="Nouveau message - ATJ Contact" />
                {/* Honeypot anti-spam Formspree : invisible pour les visiteurs, les robots le remplissent */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ display: "none" }}
                />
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
                  <label htmlFor="objet" className="label">
                    Objet *
                  </label>
                  <select id="objet" name="objet" required className="field">
                    <option value="">Sélectionnez un objet</option>
                    <option>Demande d&apos;information</option>
                    <option>Demande de devis</option>
                    <option>Suivi de commande</option>
                    <option>Réclamation</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="label">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="field"
                    placeholder="Décrivez votre besoin..."
                  />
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
                  Envoyer le message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
