const LATIN_RUN = /([A-Za-zÉéÈèÊêËëÀà0-9+/._-]+)/;

/** Keep Latin loanwords in LTR so they don't collapse inside Arabic. */
export default function BidiText({ children }: { children: string }) {
  const parts = children.split(LATIN_RUN);
  return (
    <span>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} dir="ltr" lang="en">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}
