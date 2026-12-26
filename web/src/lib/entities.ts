// Wikitext keeps HTML entities such as "&nbsp;" in stored paragraph text, so they are decoded here
// before the text is shown, compared or downloaded.
const NAMED: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: "\u00a0",
  ndash: "\u2013",
  mdash: "\u2014",
  minus: "\u2212",
  hellip: "\u2026",
  shy: "\u00ad",
  thinsp: "\u2009",
};

const ENTITY = /&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi;

export function decodeEntities(text: string): string {
  return text.replace(ENTITY, (whole, name: string) => {
    if (name[0] === "#") {
      const code = name[1] === "x" || name[1] === "X" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    }
    return NAMED[name.toLowerCase()] ?? whole;
  });
}

/** Decodes every string in an API response except SQL statements, which are shown as written. */
export function decodeResponse<T>(value: T): T {
  if (typeof value === "string") return decodeEntities(value) as T;
  if (Array.isArray(value)) return value.map(decodeResponse) as T;
  if (typeof value === "object" && value !== null) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = k === "sql" ? v : decodeResponse(v);
    return out as T;
  }
  return value;
}
