/** Client words as oversized type that travels with the scroll. Decorative: the reviews follow in full. */
export function QuoteBand({ quotes }: { quotes: string[] }) {
  const half = Math.ceil(quotes.length / 2);
  if (half < 3) return null;
  return (
    <div className="scroll-band" data-band data-zone="dark" aria-hidden="true">
      {[quotes.slice(0, half), quotes.slice(half)].map((row, index) => (
        <div key={index} className="scroll-band__track" data-band-track>
          {[...row, ...row, ...row, ...row].map((quote, position) => <span key={position}>{quote}</span>)}
        </div>
      ))}
    </div>
  );
}
