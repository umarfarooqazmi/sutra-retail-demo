import { site } from '../config/site.config';
import { about } from '../data/content';
import { credits } from '../data/credits';
import { CTASection, Img, Reveal } from '../components/ui';
import { useTitle } from '../lib/useTitle';

export default function About() {
  const p = site.pages.about;
  useTitle(p.title, about.lead);
  const photographers = [...new Set(credits.map((c) => c.photographer))];
  return (
    <>
      <header className="container-x pb-16 pt-14 md:pb-24 md:pt-24">
        <Reveal>
          <p className="eyebrow mb-6">{p.eyebrow}</p>
          <h1 className="display max-w-5xl">{p.title}</h1>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Img src={about.heroImage} alt={about.heroImageAlt} ratio="16/10" priority />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="font-heading text-[clamp(1.5rem,2.4vw,2.1rem)] leading-snug">
              {about.lead}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Chapters */}
      <section aria-label={site.labels.ourStory} className="border-t hairline">
        {about.chapters.map((c, i) => (
          <article key={c.year} className="container-x grid gap-10 border-b hairline py-16 md:py-24 lg:grid-cols-12 lg:items-center">
            <Reveal className={`lg:col-span-5 ${i % 2 ? 'lg:order-2 lg:col-start-8' : ''}`}>
              <Img src={c.image} alt={c.imageAlt} ratio="4/5" />
            </Reveal>
            <Reveal delay={0.08} className={`lg:col-span-5 ${i % 2 ? 'lg:order-1 lg:col-start-2' : 'lg:col-start-7'}`}>
              <p className="font-heading text-[clamp(3.5rem,8vw,7rem)] leading-none text-primary/90">{c.year}</p>
              <h2 className="mt-4 font-heading text-[clamp(1.9rem,3vw,2.6rem)] leading-tight">{c.title}</h2>
              <p className="lede mt-5">{c.body}</p>
            </Reveal>
          </article>
        ))}
      </section>

      {/* Philosophy */}
      <section className="container-x py-20 md:py-28" aria-labelledby="philosophy">
        <Reveal><h2 id="philosophy" className="h-section">{about.philosophyTitle}</h2></Reveal>
        <ol className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {about.philosophy.map((v, i) => (
            <Reveal as="li" key={v.title} delay={(i % 2) * 0.08} className="grid grid-cols-[3rem_1fr] gap-4 border-t hairline pt-6">
              <span className="font-heading text-2xl italic text-primary">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-heading text-[1.8rem] leading-tight">{v.title}</h3>
                <p className="mt-2 leading-relaxed muted">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal><p className="mt-14 font-heading text-2xl italic">{about.signature}</p></Reveal>
      </section>

      <CTASection />

      {/* Credits */}
      <section id="credits" className="container-x scroll-mt-28 py-14 text-sm muted" aria-labelledby="credits-title">
        <h2 id="credits-title" className="eyebrow mb-3">{site.footer.credits}</h2>
        <p className="max-w-3xl leading-relaxed">
          {site.labels.creditsLine}{' '}
          {photographers.map((u, i) => (
            <span key={u}>
              <a className="underline underline-offset-2 hover:text-primary" href={`https://unsplash.com/@${u}`} target="_blank" rel="noopener noreferrer">@{u}</a>
              {i < photographers.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </p>
      </section>
    </>
  );
}
