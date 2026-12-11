import Link from "next/link";

export function BlogCTA() {
  return (
    <div className="panel my-12!">
      <h3 className="h3 mt-0!">Besoin d&apos;une traduction juridique ?</h3>
      <p className="txt mt-2 mb-5">
        Nos traducteurs assermentés sont à votre disposition. Devis gratuit sous 2 heures.
      </p>
      <Link href="/devis" className="btn">
        Demander un devis gratuit
      </Link>
    </div>
  );
}
