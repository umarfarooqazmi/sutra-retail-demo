import { Link } from 'react-router-dom';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { site } from '../config/site.config';
import { collections, products } from '../data/catalogue';
import { brands, lookbook, testimonials } from '../data/content';
import { BrandWordmark, CollectionCard, ProductCard } from '../components/cards';
import { CallButton, DirectionsButton, Img, Reveal, SectionHeading, TextLink, WhatsAppButton } from '../components/ui';
import { ArrowIcon, ClockIcon, PinIcon } from '../components/Icons';
import { useTitle } from '../lib/useTitle';

function Hero() {
  const { hero, cta } = site;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%']);

  return (
    <section ref={ref} className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="container-x grid gap-10 pb-16 pt-8 md:pt-12 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-12 lg:items-center lg:gap-14 lg:pb-20">
        <div className="lg:col-span-6">
          <m.p className="eyebrow mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.8 }}>
            {hero.eyebrow}
          </m.p>
          <h1 id="hero-title" className="display">
            {hero.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <m.span
                  className={`block ${i === hero.headline.length - 1 ? 'italic text-primary' : ''}`}
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.2 + i * 0.12, duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {line}
                </m.span>
              </span>
            ))}
          </h1>
          <m.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.9 }}>
            <p className="lede mt-8 max-w-lg">{hero.intro}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/collections" className="btn btn-primary">
                {cta.exploreCollections}
                <ArrowIcon className="size-4" />
              </Link>
              <WhatsAppButton template="storeVisit" label={cta.bookVisit} variant="outline" />
            </div>
          </m.div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative ml-auto w-full lg:max-w-[38rem]">
            <m.div
              className="overflow-hidden"
              initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.3, ease: [0.7, 0, 0.2, 1] }}
            >
              <m.div style={{ y }} className="will-change-transform">
                <Img src={hero.image} alt={hero.imageAlt} ratio="4/5" priority zoom={false} position="center 30%" className="w-full" />
              </m.div>
            </m.div>
            <m.div
              className="absolute -bottom-8 -left-4 hidden w-[38%] border-[6px] border-bg md:block lg:hidden xl:-left-16 xl:block"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 1 }}
            >
              <Img src={hero.secondaryImage} alt={hero.secondaryImageAlt} ratio="1/1" priority zoom={false} />
            </m.div>
            <p className="mt-4 text-right text-xs uppercase tracking-[0.18em] muted md:mt-5">{hero.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedCollections() {
  const c = site.home.collections;
  const [first, second, ...rest] = collections;
  return (
    <section className="container-x py-20 md:py-28" aria-labelledby="home-collections">
      <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
        <SectionHeading eyebrow={c.eyebrow} title={<span id="home-collections">{c.title}</span>} intro={c.intro} />
        <Reveal><TextLink to="/collections">{site.cta.viewAll}</TextLink></Reveal>
      </div>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
        <Reveal className="md:col-span-7"><CollectionCard collection={first} index={0} ratio="4/5" /></Reveal>
        <Reveal delay={0.1} className="md:col-span-5 md:mt-32"><CollectionCard collection={second} index={1} ratio="4/5" /></Reveal>
        {rest.map((col, i) => (
          <Reveal key={col.id} delay={0.08 * i} className="md:col-span-4">
            <CollectionCard collection={col} index={i + 2} ratio="3/4" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BrandIntro() {
  const b = site.home.brandIntro;
  return (
    <section className="border-y hairline bg-surface/60" aria-label={b.eyebrow}>
      <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <Img src={b.image} alt={b.imageAlt} ratio="4/5" position="center 40%" />
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow mb-6">{b.eyebrow}</p>
            <blockquote className="font-heading text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.12]">
              <span className="text-accent">“</span>{b.quote}<span className="text-accent">”</span>
            </blockquote>
            <p className="lede mt-8">{b.body}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t hairline pt-8">
              {b.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-heading text-[clamp(2.2rem,4vw,3.4rem)] leading-none text-primary">{s.value}</dd>
                  <dd className="mt-2 text-xs uppercase tracking-[0.14em] muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const f = site.home.featured;
  const list = products.filter((p) => p.featured).slice(0, 8);
  return (
    <section className="container-x py-20 md:py-28" aria-labelledby="home-featured">
      <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
        <SectionHeading eyebrow={f.eyebrow} title={<span id="home-featured">{f.title}</span>} intro={f.intro} />
        <Reveal><TextLink to="/collections">{site.cta.viewAll}</TextLink></Reveal>
      </div>
      <ul className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p, i) => (
          <Reveal as="li" key={p.id} delay={(i % 4) * 0.07}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function Craft() {
  const c = site.home.craft;
  if (!site.features.showFabricGuide) return null;
  return (
    <section className="bg-secondary text-on-primary" aria-labelledby="home-craft">
      <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-6 !text-on-primary/75">{c.eyebrow}</p>
            <h2 id="home-craft" className="h-section">{c.title}</h2>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-on-primary/80">{c.body}</p>
            <Link to="/fabric-guide" className="link-u mt-10 text-on-primary">{c.link}<ArrowIcon className="size-4" /></Link>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:col-span-6 lg:col-start-7">
          <Reveal><Img src={c.images[0].src} alt={c.images[0].alt} ratio="3/4" /></Reveal>
          <Reveal delay={0.12} className="mt-12 md:mt-20"><Img src={c.images[1].src} alt={c.images[1].alt} ratio="3/4" /></Reveal>
        </div>
      </div>
    </section>
  );
}

function LookbookTeaser() {
  if (!site.features.showLookbook) return null;
  const l = site.home.lookbook;
  return (
    <section className="relative" aria-labelledby="home-lookbook">
      <Link to="/lookbook" className="group block">
        <div className="relative h-[78vh] min-h-[30rem] overflow-hidden">
          <Img src={lookbook.cover} alt={lookbook.coverAlt} ratio="auto" className="!absolute inset-0 h-full" position="center 40%" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/20 to-transparent" />
          <div className="container-x absolute inset-x-0 bottom-0 pb-14 text-bg md:pb-20">
            <Reveal>
              <p className="eyebrow mb-5 !text-bg/80">{l.eyebrow}</p>
              <h2 id="home-lookbook" className="display max-w-4xl">{lookbook.title}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-bg/85">{lookbook.intro}</p>
              <span className="link-u mt-8 text-bg">{l.link}<ArrowIcon className="size-4" /></span>
            </Reveal>
          </div>
        </div>
      </Link>
    </section>
  );
}

function TailoringTeaser() {
  if (!site.features.showTailoring) return null;
  const t = site.home.tailoring;
  return (
    <section className="container-x py-20 md:py-28" aria-labelledby="home-tailoring">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:order-2 lg:col-span-6 lg:col-start-7">
          <Img src={t.image} alt={t.imageAlt} ratio="5/4" />
        </Reveal>
        <div className="lg:order-1 lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-6">{t.eyebrow}</p>
            <h2 id="home-tailoring" className="h-section">{t.title}</h2>
            <p className="lede mt-7">{t.body}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <WhatsAppButton template="tailoring" vars={{ service: 'custom tailoring' }} label={site.cta.bookFitting} />
              <TextLink to="/tailoring">{t.link}</TextLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function BrandStrip() {
  if (!site.features.showBrandsWeCarry) return null;
  const b = site.home.brands;
  const row = [...brands, ...brands];
  return (
    <section className="border-y hairline py-12 md:py-16" aria-labelledby="home-brands">
      <div className="container-x mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-3">{b.eyebrow}</p>
          <h2 id="home-brands" className="font-heading text-3xl md:text-4xl">{b.title}</h2>
        </div>
        <TextLink to="/brands">{b.link}</TextLink>
      </div>
      <div className="overflow-hidden" aria-hidden="true">
        <div className="marquee items-center">
          {row.map((br, i) => (
            <div key={i} className="px-8 opacity-70 md:px-12">
              <BrandWordmark brand={br} className="text-2xl md:text-3xl" />
            </div>
          ))}
        </div>
      </div>
      <ul className="sr-only">{brands.map((b) => <li key={b.name}>{b.name}</li>)}</ul>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="container-x py-20 md:py-28" aria-label={site.home.testimonials.eyebrow}>
      <Reveal><p className="eyebrow mb-10">{site.home.testimonials.eyebrow}</p></Reveal>
      <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={t.name} delay={i * 0.08} className="border-t hairline pt-8">
            <blockquote className="font-heading text-[1.55rem] leading-snug">“{t.quote}”</blockquote>
            <p className="mt-6 text-sm font-semibold">{t.name}</p>
            <p className="text-sm muted">{t.detail}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function StoreIntro() {
  const s = site.home.store;
  const { address, hours } = site.contact;
  return (
    <section className="bg-surface/70 border-t hairline" aria-labelledby="home-store">
      <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
          <Img src={s.image} alt={s.imageAlt} ratio="4/3" />
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="eyebrow mb-6">{s.eyebrow}</p>
            <h2 id="home-store" className="h-section">{s.title}</h2>
            <p className="lede mt-6">{s.body}</p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="flex gap-3">
                <PinIcon className="mt-1 size-5 shrink-0 text-primary" />
                <address className="not-italic leading-relaxed">
                  {address.line1}<br />{address.line2}<br />{address.city} {address.postcode}
                </address>
              </div>
              <div className="flex gap-3">
                <ClockIcon className="mt-1 size-5 shrink-0 text-primary" />
                <ul className="leading-relaxed">
                  {hours.slice(0, 2).map((h) => (
                    <li key={h.days}><span className="font-semibold">{h.days}</span><br />{h.time}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton template="storeVisit" label={site.cta.bookVisit} />
              <DirectionsButton />
              <CallButton className="sm:hidden" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useTitle();
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <BrandIntro />
      <FeaturedProducts />
      <Craft />
      <LookbookTeaser />
      <TailoringTeaser />
      <BrandStrip />
      <Testimonials />
      <StoreIntro />
    </>
  );
}
