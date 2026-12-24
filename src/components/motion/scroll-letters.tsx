import { Fragment } from "react";

/** Letters whose weight follows the scroll (see scroll-scenes.tsx). Screen readers get the plain word. */
export function ScrollLetters({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="scroll-letters" aria-hidden="true">
        {[...text].map((letter, index) => (
          <span key={index} data-letter>
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
      </span>
    </>
  );
}

/** A section title whose letters gain weight one after another as it scrolls in. Put it in a [data-scroll-heading]. */
export function ScrollWords({ text }: { text: string }) {
  return text.split(" ").map((word, index) => <Fragment key={index}>{index ? " " : null}<ScrollLetters text={word} /></Fragment>);
}
