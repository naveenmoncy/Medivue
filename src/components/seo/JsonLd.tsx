/**
 * Renders schema.org structured data as JSON-LD. A plain <script> is correct here (not next/script):
 * this is data for search engines and AI assistants, not code to execute. "<" is escaped so page
 * content can never close the script tag.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
