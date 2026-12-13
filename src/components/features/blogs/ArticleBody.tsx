import { TriangleAlert } from "lucide-react";
import type { ArticleBlock } from "@/lib/content/types";

// Renders an article's structured blocks with the site's typography. Content arrives as data
// (paragraphs, headings, lists, callouts) rather than HTML, so nothing from a content source is
// injected into the page as markup.
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="text-base leading-8 text-brand-text sm:text-[1.0625rem]">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        switch (block.type) {
          case "heading":
            return (
              <h2 key={key} className="mt-10 font-heading text-2xl font-bold leading-snug text-brand-primary first:mt-0 sm:text-[1.65rem]">
                {block.text}
              </h2>
            );
          case "list": {
            const List = block.ordered ? "ol" : "ul";
            return (
              <List key={key} className={`mt-4 space-y-2.5 pl-1 ${block.ordered ? "list-decimal pl-6 marker:font-bold marker:text-brand-primary" : ""}`}>
                {block.items.map((item) => (
                  <li key={item} className={block.ordered ? "pl-1" : "flex gap-3"}>
                    {block.ordered ? null : <span aria-hidden="true" className="mt-[0.7rem] h-2 w-1 shrink-0 -skew-x-12 bg-brand-secondary" />}
                    <span>{item}</span>
                  </li>
                ))}
              </List>
            );
          }
          case "callout":
            return (
              <div key={key} className="mt-8 flex gap-3.5 rounded-r-md border-l-4 border-brand-error bg-[color-mix(in_srgb,var(--color-error)_6%,var(--color-white))] p-5">
                <TriangleAlert aria-hidden="true" size={20} className="mt-1 shrink-0 text-brand-error" />
                <p className="text-[0.95rem] leading-7">
                  {block.title ? <strong className="font-semibold text-brand-text">{block.title} </strong> : null}
                  {block.text}
                </p>
              </div>
            );
          default:
            return (
              <p key={key} className="mt-5 first:mt-0">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
