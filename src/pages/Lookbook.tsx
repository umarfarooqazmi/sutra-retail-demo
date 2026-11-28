import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { site } from '../config/site.config';
import { lookbook, type LookBlock } from '../data/content';
import { CTASection, Reveal } from '../components/ui';
import { WhatsAppIcon } from '../components/Icons';
import { waLink } from '../lib/whatsapp';
import { useTitle } from '../lib/useTitle';

function Parallax({ src, alt, className = '', strength = 8, position = 'center' }: { src: string; alt: string; className?: string; strength?: number; position?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden bg-surface ${className}`}>
      <m.img src={src} alt={alt} loading="lazy" decoding="async" style={{ y, objectPosition: position }} className="absolute inset-[-10%_0] h-[120%] w-full object-cover" />
    </div>
  );
}

function EnquireLink({ title, light = false }: { title: string; light?: boolean }) {
  return (
    <a
      href={waLink('lookbook', { look: title, season: lookbook.season })}
      target="_blank"
      rel="noopener noreferrer"
      className={`link-u mt-6 ${light ? 'text-bg' : 'text-primary'}`}
      aria-label={`${site.cta.enquireLook}: ${title}`}
      data-cta="whatsapp-lookbook"
    >
      <WhatsAppIcon className="size-4" />
      {site.cta.enquireLook}
    </a>
  );
}

function Block({ block, index }: { block: LookBlock; index: number }) {
  const n = String(index + 1).padStart(2, '0');
  switch (block.type) {
    case 'full':
      return (
        <figure className="relative">
          <Parallax src={block.image} alt={block.alt} className="h-[88vh] min-h-[32rem]" position="center 35%" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/50 to-transparent" />
          <figcaption className="container-x absolute inset-x-0 bottom-0 pb-12 text-bg md:pb-16">
            <Reveal>
              <p className="font-heading text-lg italic text-bg/80">{site.labels.look} {n}</p>
              <h2 className="mt-2 font-heading text-[clamp(2.4rem,6vw,5rem)] leading-none">{block.title}</h2>
              <p className="mt-4 max-w-lg text-bg/85">{block.caption}</p>
              <EnquireLink title={block.title} light />
            </Reveal>
          </figcaption>
        </figure>
      );
    case 'split':
      return (
        <figure className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-center">
          <div className={`lg:col-span-7 ${block.reverse ? 'lg:order-2 lg:col-start-6' : ''}`}>
            <Parallax src={block.image} alt={block.alt} className="aspect-[4/5] md:aspect-[5/6]" strength={6} position="center 30%" />
          </div>
          <figcaption className={`lg:col-span-4 ${block.reverse ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'}`}>
            <Reveal>
              <p className="font-heading text-lg italic text-primary">{site.labels.look} {n}</p>
              <h2 className="mt-2 font-heading text-[clamp(2.2rem,4.5vw,3.8rem)] leading-none">{block.title}</h2>
              <p className="lede mt-5">{block.caption}</p>
              <EnquireLink title={block.title} />
            </Reveal>
          </figcaption>
        </figure>
      );
    case 'quote':
      return (
        <section className="container-x py-20 md:py-32">
          <Reveal className="mx-auto max-w-4xl text-center">
            <span aria-hidden className="block font-heading text-7xl leading-none text-accent">“</span>
            <blockquote className="font-heading text-[clamp(1.9rem,4vw,3.4rem)] italic leading-[1.15]">{block.text}</blockquote>
            {block.attribution && <p className="eyebrow mt-8">{block.attribution}</p>}
          </Reveal>
        </section>
      );
    case 'pair':
      return (
        <section className="container-x grid gap-12 py-16 md:grid-cols-2 md:gap-8 md:py-24">
          {block.images.map((img, i) => (
            <figure key={img.title} className={i === 1 ? 'md:mt-40' : ''}>
              <Reveal delay={i * 0.1}>
                <Parallax src={img.image} alt={img.alt} className="aspect-[4/5]" strength={5} position="center 30%" />
                <figcaption className="mt-6">
                  <p className="font-heading text-lg italic text-primary">{site.labels.look} {n}{String.fromCharCode(97 + i)}</p>
                  <h2 className="mt-1 font-heading text-[2.2rem] leading-none">{img.title}</h2>
                  <p className="mt-3 muted">{img.caption}</p>
                  <EnquireLink title={img.title} />
                </figcaption>
              </Reveal>
            </figure>
          ))}
        </section>
      );
  }
}

export default function Lookbook() {
  useTitle(lookbook.title, lookbook.intro);
  let look = 0;
  return (
    <>
      <header className="container-x pb-12 pt-14 md:pb-20 md:pt-24">
        <Reveal>
          <p className="eyebrow mb-6">{lookbook.eyebrow} · {lookbook.season}</p>
          <h1 className="font-heading text-[clamp(3.2rem,11vw,10rem)] leading-[0.88] tracking-[-0.03em]">
            {lookbook.title.split(' ').slice(0, -1).join(' ')} <span className="italic text-primary">{lookbook.title.split(' ').slice(-1)}</span>
          </h1>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 grid gap-6 md:grid-cols-12">
          <p className="lede md:col-span-6 md:col-start-7">{lookbook.intro}</p>
        </Reveal>
      </header>

      <div>
        {lookbook.blocks.map((b, i) => {
          const idx = b.type === 'quote' ? -1 : look++;
          return <Block key={i} block={b} index={idx} />;
        })}
      </div>

      <CTASection title={site.pages.lookbook.closing.title} body={site.pages.lookbook.closing.body} label={site.cta.personalStyling} />
    </>
  );
}
