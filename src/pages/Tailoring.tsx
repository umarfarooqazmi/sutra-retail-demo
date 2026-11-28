import { site } from '../config/site.config';
import { tailoringServices } from '../data/content';
import { CTASection, Img, Reveal, SectionHeading, WhatsAppButton } from '../components/ui';
import { WhatsAppIcon } from '../components/Icons';
import { formatPrice } from '../lib/format';
import { waLink } from '../lib/whatsapp';
import { useTitle } from '../lib/useTitle';

export default function Tailoring() {
  const t = site.pages.tailoring;
  useTitle(t.eyebrow, t.intro);
  return (
    <>
      <header className="container-x grid gap-10 pb-16 pt-14 md:pb-24 md:pt-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow mb-6">{t.eyebrow}</p>
            <h1 className="display">{t.title}</h1>
            <p className="lede mt-8 max-w-xl">{t.intro}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton template="tailoring" vars={{ service: 'a tailoring consultation' }} label={site.cta.bookFitting} />
              <WhatsAppButton template="storeVisit" label={site.cta.bookVisit} variant="outline" icon={false} />
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <Img src={t.heroImage} alt={t.heroImageAlt} ratio="4/5" priority position="center 40%" />
        </Reveal>
      </header>

      {/* Services */}
      <section className="border-t hairline bg-surface/60" aria-labelledby="services-title">
        <div className="container-x py-20 md:py-28">
          <SectionHeading title={<span id="services-title">{t.servicesTitle}</span>} />
          <ul className="mt-12 grid gap-px border hairline bg-line md:grid-cols-2 lg:grid-cols-3">
            {tailoringServices.map((s, i) => {
              const price = formatPrice(s.priceFrom);
              return (
                <Reveal as="li" key={s.id} delay={(i % 3) * 0.06} className="flex flex-col bg-surface p-7 md:p-9">
                  <p className="font-heading text-lg italic text-primary">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="h-card mt-2">{s.name}</h3>
                  <p className="mt-3 leading-relaxed muted">{s.description}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] muted">{t.turnaroundLabel}</dt>
                      <dd className="mt-1 font-semibold">{s.turnaround}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] muted">{price ? t.priceLabel : site.labels.price}</dt>
                      <dd className={`mt-1 font-heading text-primary ${price ? 'text-xl' : 'text-lg italic'}`}>{price ?? site.labels.onRequest}</dd>
                    </div>
                  </dl>
                  <a href={waLink('tailoring', { service: s.whatsappLabel })} target="_blank" rel="noopener noreferrer" className="link-u mt-auto self-start pt-8 text-primary" aria-label={`${site.cta.bookFitting}: ${s.name}`} data-cta="whatsapp-tailoring">
                    <WhatsAppIcon className="size-4" />
                    {site.cta.bookFitting}
                  </a>
                </Reveal>
              );
            })}
          </ul>
          <p className="mt-8 text-sm muted">{site.features.showPrices ? t.note : site.labels.enquirePrice}</p>
        </div>
      </section>

      {/* How it works */}
      <section className="container-x py-20 md:py-28" aria-labelledby="how-title">
        <SectionHeading title={<span id="how-title">{t.howTitle}</span>} />
        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {t.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="relative border-t border-ink pt-8">
              <span className="font-heading text-6xl leading-none text-primary/90">{i + 1}</span>
              <h3 className="mt-5 font-heading text-[1.75rem] leading-tight">{s.title}</h3>
              <p className="mt-3 leading-relaxed muted">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Wedding bespoke */}
      <section className="bg-secondary text-on-primary" aria-labelledby="wedding-title">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="grid grid-cols-3 gap-3 md:gap-5 lg:col-span-6">
            {t.gallery.map((g, i) => (
              <Reveal key={g.src} delay={i * 0.08} className={i === 1 ? 'mt-10' : ''}>
                <Img src={g.src} alt={g.alt} ratio="3/5" />
              </Reveal>
            ))}
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <h2 id="wedding-title" className="h-section">{t.weddingTitle}</h2>
            <p className="mt-6 text-lg leading-relaxed text-on-primary/80">{t.weddingBody}</p>
            <ul className="mt-8 divide-y divide-on-primary/15 border-y border-on-primary/15">
              {t.weddingPoints.map((p) => (
                <li key={p} className="flex items-center gap-4 py-3.5">
                  <span aria-hidden className="size-1.5 rotate-45 bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
            <a href={waLink('tailoring', { service: 'wedding / festive bespoke' })} target="_blank" rel="noopener noreferrer" className="btn mt-10 bg-on-primary text-secondary hover:bg-bg">
              <WhatsAppIcon className="size-[1.1rem]" />
              {site.cta.bookFitting}
            </a>
          </Reveal>
        </div>
      </section>

      <CTASection template="tailoring" vars={{ service: 'a fitting' }} label={site.cta.bookFitting} />
    </>
  );
}
