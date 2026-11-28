import { site } from '../config/site.config';
import { brands } from '../data/content';
import { BrandWordmark } from '../components/cards';
import { CTASection, PageHeader, Reveal } from '../components/ui';
import { waLink } from '../lib/whatsapp';
import { useTitle } from '../lib/useTitle';

export default function Brands() {
  const p = site.pages.brands;
  useTitle(p.title, p.intro);
  return (
    <>
      <PageHeader eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="container-x pb-20" aria-label={p.title}>
        <ul className="grid grid-cols-2 gap-px border hairline bg-line md:grid-cols-4">
          {brands.map((b, i) => (
            <Reveal as="li" key={b.name} delay={(i % 4) * 0.05} className="bg-bg">
              <a
                href={waLink('brand', { brandName: b.name })}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex aspect-[4/3] flex-col items-center justify-center gap-3 px-4 text-center text-ink/60 grayscale transition-colors duration-500 hover:bg-surface hover:text-primary"
                aria-label={`${site.labels.askAbout} ${b.name}`}
              >
                <BrandWordmark brand={b} className="whitespace-normal text-[1.35rem] leading-tight md:text-[1.7rem]" />
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {site.cta.askWhatsApp}
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-sm muted">{p.note}</p>
      </section>
      <CTASection />
    </>
  );
}
