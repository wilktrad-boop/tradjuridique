import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

export function ArticleHeader({ title, meta }: { title: ReactNode; meta: string }) {
  return (
    <header className="border-b border-line bg-sheet">
      <div className="wrap py-10 lg:py-16">
        <Link href="/blog" className="link text-[15px]!">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden /> Tous les guides
        </Link>
        <h1 className="h1 mt-6 max-w-[860px]">{title}</h1>
        <p className="small mt-4">{meta}</p>
      </div>
    </header>
  );
}
