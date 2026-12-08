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
