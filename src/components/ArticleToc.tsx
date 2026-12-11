/** Sommaire en marge des guides. */
export function ArticleToc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="Sommaire" className="self-start lg:sticky lg:top-28">
      <p className="note mb-3">Dans ce guide</p>
      <ol className="border-l border-line-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="block py-1.5 pl-4 text-[15px] leading-[22px] text-ink-2 transition-colors hover:text-stamp"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
