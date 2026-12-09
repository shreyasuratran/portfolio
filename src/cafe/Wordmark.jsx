// Café wordmark. `Lockup` is the horizontal mark (italic serif name over a
// spaced "CAFÉ" between rules); `Seal` is a round stamp used on stationery.

export function Lockup({ className = '', size = 'clamp(3.25rem, 7vw, 6rem)' }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none text-c-ink ${className}`} style={{ fontSize: size }}>
      <span className="font-serif italic tracking-[-0.015em]">Shreya&rsquo;s</span>
      <span className="mt-[0.14em] flex w-full items-center gap-[0.28em] text-[max(0.2em,12px)] font-semibold uppercase tracking-[0.42em] text-c-brown">
        <span aria-hidden className="h-px flex-1 bg-current opacity-60" />
        <span className="-mr-[0.42em]">Café</span>
        <span aria-hidden className="h-px flex-1 bg-current opacity-60" />
      </span>
    </span>
  );
}

export function Seal({ size = 56, className = '' }) {
  const id = `seal-${size}`;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={`text-c-brown ${className}`} aria-hidden>
      <defs>
        <path id={id} d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" />
      </defs>
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" strokeWidth="0.75" />
      <text fontSize="9.5" fontWeight="600" letterSpacing="2.6" fill="currentColor" fontFamily="Inter Variable, system-ui, sans-serif">
        <textPath href={`#${id}`}>SHREYA&rsquo;S CAFÉ · GOOD FOOD · NEW PLACES ·</textPath>
      </text>
      {/* cup */}
      <path d="M38 47h20v6a10 10 0 0 1-20 0z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M58 49h2.5a3.5 3.5 0 0 1 0 7H57" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M44 42c0-2 2-2 2-4M50 42c0-2 2-2 2-4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
