// Tokens live as CSS variables in src/styles/index.css; mapped here.
/** @type {import('tailwindcss').Config} */
const v = (name) => `var(--${name})`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: Object.fromEntries(
        [
          'ivory', 'paper', 'stone', 'rule', 'charcoal', 'graphite', 'muted', 'blue',
          'blue-soft', 'night', 'night-muted', 'cream', 'oak', 'walnut', 'sage', 'olive', 'espresso',
          'c-paper', 'c-sheet', 'c-ink', 'c-sub', 'c-brown', 'c-rule',
        ].map((n) => [n, v(n)]),
      ),
      fontFamily: {
        display: v('font-display'),
        sans: v('font-body'),
        serif: v('font-serif'),
      },
      fontSize: {
        hero: [v('size-hero'), { lineHeight: '0.9', letterSpacing: '-0.045em' }],
        section: [v('size-section'), { lineHeight: '0.98', letterSpacing: '-0.04em' }],
      },
      maxWidth: { content: v('content-width') },
      transitionTimingFunction: { out: v('ease-out'), 'in-out': v('ease-in-out') },
    },
  },
  plugins: [],
};
