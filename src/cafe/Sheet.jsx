import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import useLenis from '../hooks/useLenis.jsx';
import { Seal } from './Wordmark.jsx';

// Side sheet on <dialog> (native focus trap, Esc closes, page inert), set
// like a printed menu card: inset rule, seal, centered title.
export default function Sheet({ open, onClose, title, subtitle, children }) {
  const ref = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lenis?.stop();
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) lenis?.start();
  }, [open, lenis]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="sheet-title"
      className="cafe-sheet m-0 ml-auto h-[100dvh] max-h-none w-full max-w-[36rem] bg-c-sheet p-0 text-c-ink backdrop:bg-[rgba(43,33,27,0.28)]"
    >
      <div aria-hidden className="pointer-events-none absolute inset-3 z-10 border border-c-rule sm:inset-4" />
      <div className="relative h-full overflow-y-auto overscroll-contain" data-lenis-prevent>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full text-c-sub transition-colors hover:bg-c-paper hover:text-c-ink sm:right-7 sm:top-7"
        >
          <FiX aria-hidden size={20} />
        </button>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="px-8 pb-14 pt-12 sm:px-12"
          >
            <header className="text-center">
              <Seal size={52} className="mx-auto" />
              <h2 id="sheet-title" className="mt-5 font-serif text-[2.75rem] leading-none tracking-[-0.01em]">
                {title}
              </h2>
              {subtitle && <p className="serif mt-3 text-lg text-c-sub">{subtitle}</p>}
              <div className="c-ornament mt-7" aria-hidden>
                <svg width="8" height="8" viewBox="0 0 8 8">
                  <path d="M4 0 8 4 4 8 0 4z" fill="currentColor" />
                </svg>
              </div>
            </header>
            <div className="mt-8">{children}</div>
          </motion.div>
        )}
      </div>
    </dialog>
  );
}

// Children fade up one after another when a panel opens.
export const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.2 } },
};
export const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};
