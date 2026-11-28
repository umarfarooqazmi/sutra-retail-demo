import { useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { site } from '../config/site.config';
import { collections, products } from '../data/catalogue';
import { ProductCard } from '../components/cards';
import { CTASection, Img, PageHeader, Reveal } from '../components/ui';
import { useTitle } from '../lib/useTitle';

export default function Collections() {
  const p = site.pages.collections;
  useTitle(p.title, p.intro);
  const [params, setParams] = useSearchParams();
  const active = collections.some((c) => c.id === params.get('category')) ? params.get('category')! : 'all';
  const activeCollection = collections.find((c) => c.id === active);

  const list = useMemo(() => (active === 'all' ? products : products.filter((pr) => pr.collection === active)), [active]);

  const select = (id: string) => {
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const tabBar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = tabBar.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el && tabBar.current) tabBar.current.scrollTo({ left: el.offsetLeft - 20, behavior: 'smooth' });
  }, [active]);

  const tabs = [{ id: 'all', name: p.filterAll }, ...collections.map((c) => ({ id: c.id, name: c.name }))];

  return (
    <>
      <PageHeader eyebrow={p.eyebrow} title={p.title} intro={p.intro} />

      {/* Category overview — image-led cards */}
      <section className="container-x" aria-label={p.filterLabel}>
        <ul className="no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-5 md:gap-5 md:overflow-visible md:px-0">
          {collections.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.05} className="w-[62vw] shrink-0 snap-start sm:w-[40vw] md:w-auto">
              <button type="button" onClick={() => select(c.id)} aria-pressed={active === c.id} className="group block w-full text-left">
                <div className={`relative outline-offset-4 transition-[outline-color] ${active === c.id ? 'outline outline-1 outline-primary' : ''}`}>
                  <Img src={c.image} alt="" ratio="3/4" position="center 30%" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 to-transparent" />
                  <p className="absolute inset-x-4 bottom-4 font-heading text-[1.35rem] leading-tight text-bg">{c.name}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Filter + grid */}
      <section className="container-x pb-24 pt-14 md:pt-20" aria-labelledby="products-heading">
        <h2 id="products-heading" className="sr-only">{activeCollection?.name ?? p.filterAll}</h2>
        <div className="sticky top-[4.5rem] z-20 -mx-5 border-b hairline bg-bg/95 px-5 md:top-20 md:mx-0 md:px-0">
          <div ref={tabBar} role="group" aria-label={p.filterLabel} className="no-scrollbar relative flex gap-1 overflow-x-auto py-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => select(t.id)}
                aria-pressed={active === t.id}
                className={`min-h-11 shrink-0 px-4 text-[0.74rem] font-semibold uppercase tracking-[0.14em] transition-colors ${active === t.id ? 'bg-ink text-bg' : 'hover:text-primary'}`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <m.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            {activeCollection && <p className="lede mt-10 max-w-2xl">{activeCollection.description}</p>}
            <p className="mt-8 text-xs uppercase tracking-[0.18em] muted" aria-live="polite">
              {list.length} {list.length === 1 ? site.labels.piece : site.labels.pieces}
            </p>
            {list.length ? (
              <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((pr) => (
                  <li key={pr.id}>
                    <ProductCard product={pr} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="lede mt-10">{p.empty}</p>
            )}
          </m.div>
        </AnimatePresence>
      </section>

      <CTASection title={p.closing.title} body={p.closing.body} label={site.cta.personalStyling} />
    </>
  );
}
