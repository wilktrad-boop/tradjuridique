/** Un acte etranger et sa traduction tamponnee : le resultat que recoit le client. */
const original = [
  ["Nome próprio", "Inês Maria"],
  ["Apelidos", "Duarte Ferreira"],
  ["Nascimento", "14 de março de 1991"],
  ["Naturalidade", "Braga"],
  ["Pai", "Rui Ferreira"],
  ["Mãe", "Teresa Duarte"],
];

const traduction = [
  ["Prénoms", "Inês Maria"],
  ["Nom", "Duarte Ferreira"],
  ["Naissance", "14 mars 1991"],
  ["Lieu", "Braga (Portugal)"],
  ["Père", "Rui Ferreira"],
  ["Mère", "Teresa Duarte"],
];

const sheet =
  "border border-line p-6 text-xs leading-[18px] shadow-[0_8px_24px_rgb(20_33_61/0.07)] sm:absolute sm:h-[500px] sm:w-[58%] sm:p-7 sm:pb-6";

function Rows({ rows }: { rows: string[][] }) {
  return (
    <div className="mt-4">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="grid min-h-10 grid-cols-[96px_1fr] items-center gap-2 border-t border-line"
        >
          <span className="text-ink-3">{label}</span>
          <span>{value}</span>
        </div>
      ))}
    </div>
  );
}

function Tag({ children }: { children: string }) {
  return (
    <span className="absolute top-5 right-5 rounded-[3px] border border-line px-2 text-[11px] text-ink-3">
      {children}
    </span>
  );
}

export function Specimen() {
  return (
    <div
      role="img"
      aria-label="Spécimen : un acte de naissance portugais et sa traduction en français, avec le tampon du traducteur assermenté"
      className="relative mx-auto w-full max-w-[640px] pb-6 sm:h-[610px] sm:pb-0"
    >
      <div
        className={`${sheet} relative h-[260px] overflow-hidden bg-[#eef3ec] sm:top-0 sm:left-0`}
        lang="pt"
      >
        <Tag>Espécime</Tag>
        <p className="text-ink-3">Conservatória do Registo Civil</p>
        <p className="mt-3.5 mb-1 font-heading text-[19px] leading-6 font-medium">
          Assento de nascimento
        </p>
        <p className="text-ink-3">N.º 412 do ano de 1991</p>
        <Rows rows={original} />
      </div>
      <div
        className={`${sheet} relative z-10 -mt-24 ml-6 min-h-[480px] bg-sheet sm:top-24 sm:right-0 sm:mt-0 sm:ml-0 sm:min-h-0`}
      >
        <Tag>Spécimen</Tag>
        <p className="text-ink-3">Bureau de l&apos;état civil</p>
        <p className="mt-3.5 mb-1 font-heading text-[19px] leading-6 font-medium">
          Acte de naissance
        </p>
        <p className="text-ink-3">N° 412 de l&apos;année 1991</p>
        <Rows rows={traduction} />
        <p className="absolute bottom-6 left-6 w-[132px] font-heading text-stamp sm:left-7">
          Traduction certifiée conforme à l&apos;original, ne varietur n° 26-118
        </p>
        <svg
          viewBox="0 0 176 176"
          fill="none"
          stroke="currentColor"
          className="absolute right-2 -bottom-8 h-40 w-40 -rotate-11 text-stamp mix-blend-multiply sm:-right-6 sm:h-44 sm:w-44 lg:right-0 xl:-right-6"
        >
          <circle cx="88" cy="88" r="82" strokeWidth="2.5" />
          <circle cx="88" cy="88" r="77" />
          <circle cx="88" cy="88" r="50" strokeWidth="1.2" />
          <defs>
            <path id="sceau-haut" d="M28 88a60 60 0 1 1 120 0" />
            <path id="sceau-bas" d="M20 88a68 68 0 0 0 136 0" />
          </defs>
          <g fill="currentColor" stroke="none" fontSize="12.5" fontWeight="500" textAnchor="middle">
            <text>
              <textPath href="#sceau-haut" startOffset="50%" textLength="176">
                Traducteur assermenté
              </textPath>
            </text>
            <text>
              <textPath href="#sceau-bas" startOffset="50%" textLength="150">
                près la cour d&apos;appel
              </textPath>
            </text>
            <text x="88" y="86" fontSize="24" fontWeight="400" className="font-heading">
              PT–FR
            </text>
            <text x="88" y="105" fontSize="11" fontWeight="400">
              Spécimen
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
