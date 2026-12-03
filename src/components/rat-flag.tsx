import { Locale } from "@/i18n/config";

// Drawn on a 6 × 4 grid. Flag emojis would show as two letters on Windows.
const flags: Record<Locale, React.ReactNode> = {
  fr: (
    <>
      <path fill="#0055a4" d="M0 0h2v4H0z" />
      <path fill="#fff" d="M2 0h2v4H2z" />
      <path fill="#ef4135" d="M4 0h2v4H4z" />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h6v4H0z" />
      <path stroke="#fff" strokeWidth="0.9" d="M0 0l6 4M6 0L0 4" />
      <path stroke="#c8102e" strokeWidth="0.35" d="M0 0l6 4M6 0L0 4" />
      <path stroke="#fff" strokeWidth="1.4" d="M3 0v4M0 2h6" />
      <path stroke="#c8102e" strokeWidth="0.8" d="M3 0v4M0 2h6" />
    </>
  ),
  de: (
    <>
      <path fill="#000" d="M0 0h6v1.34H0z" />
      <path fill="#d00" d="M0 1.33h6v1.34H0z" />
      <path fill="#ffce00" d="M0 2.66h6V4H0z" />
    </>
  ),
  it: (
    <>
      <path fill="#009246" d="M0 0h2v4H0z" />
      <path fill="#fff" d="M2 0h2v4H2z" />
      <path fill="#ce2b37" d="M4 0h2v4H4z" />
    </>
  ),
};

export default function RatFlag({ locale }: { locale: Locale }) {
  return (
    <svg viewBox="0 0 48 32" className="h-7 w-[42px]" aria-hidden="true">
      <g className="fill-slate-500 stroke-slate-500 dark:fill-slate-300 dark:stroke-slate-300">
        <path
          d="M8 26C1 27 0 21 4 19"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M7 29c-1-9 5-14 11-13 5 1 7 6 6 13z" />
        <circle cx="19" cy="9" r="3.5" />
        <path d="M17 14c1-5 7-6 9-2l4 4c0 2-5 4-9 3z" />
        <path d="M21 22l11-2" fill="none" strokeWidth="2.5" />
        <path d="M32 2v28" fill="none" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <circle cx="24" cy="13.5" r="1" className="fill-slate-100 dark:fill-slate-900" />
      <svg x="32.75" y="3" width="15" height="10" viewBox="0 0 6 4">
        {flags[locale]}
      </svg>
    </svg>
  );
}
