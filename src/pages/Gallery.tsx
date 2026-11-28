import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { site } from '../config/site.config';
import { gallery } from '../data/content';
import { CTASection, PageHeader, Reveal } from '../components/ui';
import { ArrowIcon, ArrowLeftIcon, CloseIcon } from '../components/Icons';
import { useTitle } from '../lib/useTitle';

function Lightbox({ index, onClose, onMove }: { index: number; onClose: () => void; onMove: (d: number) => void }) {
  const p = site.pages.gallery;
  const img = gallery[index];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [onClose, onMove]);

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={img.alt}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 md:p-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <m.figure key={img.src} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }} className="max-h-full" onClick={(e) => e.stopPropagation()}>
        <img src={img.src} alt={img.alt} className="max-h-[78vh] w-auto max-w-full object-contain" />
        <figcaption className="mt-4 text-center text-sm text-bg/75">
          {img.alt} <span className="ml-3 text-bg/50">{index + 1} / {gallery.length}</span>
        </figcaption>
      </m.figure>
      <button ref={closeRef} type="button" onClick={onClose} aria-label={p.close} className="absolute right-3 top-3 grid size-12 place-items-center text-bg hover:text-accent md:right-6 md:top-6">
        <CloseIcon className="size-7" />
      </button>
      <button type="button" onClick={(e) => { e.stopPropagation(); onMove(-1); }} aria-label={p.prev} className="absolute bottom-4 left-4 grid size-12 place-items-center border border-bg/30 text-bg hover:bg-bg hover:text-ink md:bottom-auto md:left-6">
        <ArrowLeftIcon />
      </button>
      <button type="button" onClick={(e) => { e.stopPropagation(); onMove(1); }} aria-label={p.next} className="absolute bottom-4 right-4 grid size-12 place-items-center border border-bg/30 text-bg hover:bg-bg hover:text-ink md:bottom-auto md:right-6">
        <ArrowIcon />
      </button>
    </m.div>
  );
}

export default function Gallery() {
  const p = site.pages.gallery;
  useTitle(p.title, p.intro);
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((d: number) => setOpen((i) => (i == null ? i : (i + d + gallery.length) % gallery.length)), []);

  return (
    <>
      <PageHeader eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="container-x pb-24" aria-label={p.title}>
        <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
          {gallery.map((g, i) => (
            <Reveal as="li" key={g.src} delay={(i % 3) * 0.06} className="break-inside-avoid">
              <button type="button" onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden bg-surface" aria-label={`${g.alt} — ${site.labels.openLarger}`}>
                <img src={g.src} alt={g.alt} loading="lazy" decoding="async" className={`w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04] ${g.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`} />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
              </button>
            </Reveal>
          ))}
        </ul>
      </section>
      <AnimatePresence>{open != null && <Lightbox index={open} onClose={close} onMove={move} />}</AnimatePresence>
      <CTASection />
    </>
  );
}
