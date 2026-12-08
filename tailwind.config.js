// Design tokens live as CSS variables in src/styles/index.css; this maps them
// into Tailwind utilities. Dark only at launch.
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        border: 'var(--border)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        accent: { DEFAULT: 'var(--accent)', soft: 'var(--accent-soft)' },
        warm: 'var(--warm)',
        brick: {
          violet: 'var(--brick-violet)',
          amber: 'var(--brick-amber)',
          coral: 'var(--brick-coral)',
          cyan: 'var(--brick-cyan)',
        },
      },
      fontFamily: {
        display: 'var(--font-display)',
        sans: 'var(--font-body)',
        serif: 'var(--font-serif)',
        mono: 'var(--font-mono)',
      },
      fontSize: {
        hero: ['var(--size-hero)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        section: ['var(--size-section)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        label: ['0.75rem', { lineHeight: '1', letterSpacing: '0.12em' }],
      },
      maxWidth: { content: 'var(--content-width)' },
      borderRadius: { card: 'var(--radius-card)' },
      transitionTimingFunction: { out: 'var(--ease-out)' },
      transitionDuration: { hover: '200ms' },
    },
  },
  plugins: [],
};
