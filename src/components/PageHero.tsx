import Image from "next/image";
import type { ReactNode } from "react";

/** En-tete sombre des pages interieures : image du metier sous un voile bleu nuit. */
export function PageHero({
  image = "/images/hero-dossier.webp",
  note,
  title,
  lead,
  children,
}: {
  image?: string;
  note?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-night text-white">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        preload
        className="object-cover saturate-[.55]"
      />
      <div className="absolute inset-0 bg-night/85 lg:bg-transparent lg:bg-linear-to-r lg:from-night/95 lg:via-night/88 lg:to-night/45" />
      <div className="wrap relative py-14 lg:py-20">
        <div className="max-w-[720px]">
          {note && <p className="mb-3 font-heading text-[15px] leading-6 text-[#b9c8ea]">{note}</p>}
          <h1 className="h1">{title}</h1>
          {lead && (
            <p className="mt-5 max-w-[620px] text-lg leading-[30px] text-[#d3dbe8]">{lead}</p>
          )}
          {children && <div className="actions mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
