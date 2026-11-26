import Link from "next/link";

// Renders "[label](/path)" inline links inside plain strings.
export function RichText({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link
        key={m.index}
        href={m[2]}
        className="text-navy underline decoration-champagne underline-offset-4 hover:text-champagne"
      >
        {m[1]}
      </Link>,
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function ContentBlock({ block }) {
  if (typeof block === "string") {
    return (
      <p className="mt-5 text-base leading-8 text-navy/70">
        <RichText text={block} />
      </p>
    );
  }
  if (block.h3) {
    return <h3 className="mt-9 font-serif text-2xl text-navy">{block.h3}</h3>;
  }
  if (block.ul || block.ol) {
    const items = block.ul || block.ol;
    const Tag = block.ol ? "ol" : "ul";
    return (
      <Tag
        className={`mt-5 space-y-3 pl-6 text-base leading-7 text-navy/70 ${
          block.ol ? "list-decimal" : "list-disc marker:text-champagne"
        }`}
      >
        {items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </Tag>
    );
  }
  if (block.table) {
    const [head, ...rows] = block.table;
    return (
      <div className="mt-7 overflow-x-auto rounded-xl border border-navy/15">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          {block.caption && (
            <caption className="caption-bottom px-4 py-3 text-left text-xs text-navy/50">
              {block.caption}
            </caption>
          )}
          <thead className="bg-navy text-white">
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t border-navy/10 odd:bg-white">
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-3 align-top leading-6 text-navy/70">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return null;
}

export function ContentSections({ sections }) {
  return sections.map((s) => (
    <section key={s.h2} className="mt-16 first:mt-0">
      <h2 className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] md:text-4xl">
        {s.h2}
      </h2>
      {s.blocks.map((b, i) => (
        <ContentBlock key={i} block={b} />
      ))}
    </section>
  ));
}
