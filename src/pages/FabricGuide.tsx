import { site } from '../config/site.config';
import { fabrics } from '../data/content';
import { CTASection, Img, PageHeader, Reveal } from '../components/ui';
import { WhatsAppIcon } from '../components/Icons';
import { waLink } from '../lib/whatsapp';
import { useTitle } from '../lib/useTitle';

export default function FabricGuide() {
  const p = site.pages.fabricGuide;
  useTitle(p.title, p.intro);
  return (
    <>
      <PageHeader eyebrow={p.eyebrow} title={p.title} intro={p.intro}>
        <nav aria-label={site.labels.fabricsNav} className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t hairline pt-6">
          {fabrics.map((f) => (
            <a key={f.id} href={`#${f.id}`} className="py-1 font-heading text-xl transition-colors hover:text-primary">{f.name}</a>
          ))}
        </nav>
      </PageHeader>

      <section className="container-x pb-24" aria-label={p.title}>
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
          {fabrics.map((f, i) => (
            <Reveal as="li" key={f.id} delay={(i % 3) * 0.07}>
              <article id={f.id} className="flex h-full scroll-mt-28 flex-col">
                <div className="relative">
                  <Img src={f.image} alt={f.imageAlt} ratio="4/3" />
                  <span className="absolute left-0 top-0 bg-bg px-3 py-1.5 font-heading text-lg italic text-primary">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h2 className="mt-6 font-heading text-[2.3rem] leading-none">{f.name}</h2>
                <p className="mt-3 leading-relaxed">{f.what}</p>
                <dl className="mt-6 divide-y hairline border-y text-[0.95rem]">
                  {([['feel', f.feel], ['season', f.season], ['care', f.care]] as const).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                      <dt className="pt-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">{p.labels[k]}</dt>
                      <dd className="muted">{v}</dd>
                    </div>
                  ))}
                </dl>
                <a href={waLink('fabric', { fabric: f.name.toLowerCase() })} target="_blank" rel="noopener noreferrer" className="link-u mt-auto self-start pt-6 text-primary" aria-label={`${site.cta.askWhatsApp}: ${f.name}`} data-cta="whatsapp-fabric">
                  <WhatsAppIcon className="size-4" />
                  {site.cta.askWhatsApp}
                </a>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>

      <CTASection eyebrow={p.eyebrow} title={p.closing.title} body={p.closing.body} template="fabric" vars={{ fabric: 'the right' }} label={site.cta.askWhatsApp} tone="forest" />
    </>
  );
}
