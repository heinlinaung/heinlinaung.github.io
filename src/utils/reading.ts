/** Rough reading time from raw markdown, ignoring code, HTML and SVG markup. */
export function readingTime(body: string): string {
  const text = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]+>/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 230))} min`;
}
