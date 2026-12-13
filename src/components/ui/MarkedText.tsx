import type { CSSProperties } from "react";

interface MarkedTextProps {
  text: string;
  /** Use the thin underline version of the marker, for white text on blue. */
  light?: boolean;
}

// Sets the slanted green marker from the homepage banner ("independence.") under the last word of a
// title. The words themselves are unchanged; only the final word is wrapped for styling.
export function MarkedText({ text, light = false }: MarkedTextProps) {
  const trimmed = text.trimEnd();
  const splitAt = trimmed.lastIndexOf(" ");
  const markClassName = `mv-mark${light ? " mv-mark-light" : ""}`;

  if (splitAt < 0) {
    return <span className={markClassName}>{trimmed}</span>;
  }

  return (
    <>
      {trimmed.slice(0, splitAt + 1)}
      <span className={markClassName}>{trimmed.slice(splitAt + 1)}</span>
    </>
  );
}

/** Style for a `.mv-fit-title` heading: the letter count of the title's longest word, so the
 *  title can scale down on narrow screens just enough for that word to fit (see globals.css). */
export function fitTitleStyle(text: string): CSSProperties {
  const longestWord = Math.max(0, ...text.split(/\s+/).map((word) => word.length));
  return { "--mv-title-chars": String(longestWord) } as CSSProperties;
}
