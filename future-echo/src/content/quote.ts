/**
 * Quotes a fragment of the user's own writing without splicing it into a
 * sentence. Trailing punctuation is removed so the quote can end cleanly,
 * long input is truncated on a word boundary, and the result always reads as
 * a quotation rather than as the Echo's own words.
 */
export function quoteExcerpt(value: string, maxWords = 22): string {
  const cleaned = value
    .replace(/\s+/g, " ")
    .replace(/^[\s"'“”‘’]+|[\s"'“”‘’]+$/g, "")
    .replace(/[.!?…]+$/g, "")
    .trim();

  if (!cleaned) return "";

  const words = cleaned.split(" ");
  const truncated = words.length > maxWords;
  const body = truncated ? `${words.slice(0, maxWords).join(" ")}…` : cleaned;

  return `“${body}${truncated ? "" : "."}”`;
}
