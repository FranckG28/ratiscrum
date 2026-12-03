// The homepage headline. The word for winning is set in the gold of a first
// place and wears a crown cut in facets, like the team's rat.
export default function Tagline({
  parts: [before, word, after],
}: {
  parts: string[];
}) {
  return (
    <>
      {before}
      <span className="group relative inline-block whitespace-nowrap text-[#ffce4a]">
        <span
          aria-hidden
          className="tagline-crown pointer-events-none absolute -left-[0.08em] -top-[0.13em] block w-[0.6em]"
        >
          <svg
            viewBox="0 0 48 36"
            className="block w-full -rotate-12 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-[0.08em] motion-safe:group-hover:-rotate-[20deg]"
          >
            <g stroke="#14101f" strokeWidth="2.5" strokeLinejoin="round">
              <path d="M5 33 2 7l13 10L24 2l9 15L46 7l-3 26Z" fill="#ffce4a" />
              <path d="M2 7l13 10-10 16Z" fill="#ffe7a3" />
              <path d="M24 2l9 15-9 16-9-16Z" fill="#ffe7a3" />
              <path d="M46 7 43 33 33 17Z" fill="#e6a72c" />
              <path d="M5 33h38" fill="none" />
            </g>
          </svg>
        </span>
        {word}
      </span>
      {after}
    </>
  );
}
