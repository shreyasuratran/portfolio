import { useEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';
import useLenis from '../hooks/useLenis.jsx';

// Side sheet built on <dialog>: native focus trap, Esc to close, inert page.
export default function Sheet({ open, onClose, title, kicker, children }) {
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
      className="cafe-sheet m-0 ml-auto h-[100dvh] max-h-none w-full max-w-[34rem] bg-cream p-0 text-espresso backdrop:bg-espresso/30 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-start justify-between gap-6 border-b border-espresso/10 px-7 pb-5 pt-7">
          <div>
            {kicker && <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">{kicker}</p>}
            <h2 id="sheet-title" className="serif mt-1 text-[2.4rem] leading-none tracking-[-0.01em]">
              {title}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="-mr-2 grid h-11 w-11 place-items-center rounded-full hover:bg-espresso/5" aria-label="Close">
            <FiX aria-hidden size={20} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto overscroll-contain px-7 py-6" data-lenis-prevent>
          {children}
        </div>
      </div>
    </dialog>
  );
}
