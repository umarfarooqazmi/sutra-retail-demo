import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { m, useReducedMotion } from 'framer-motion';
import { site } from '../config/site.config';
import { waLink, telLink } from '../lib/whatsapp';
import { ArrowIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons';

type TemplateKey = keyof typeof site.whatsapp;

/* ── Reveal on scroll ───────────────────────────────────────────────────── */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li' | 'section' | 'figure' | 'article' }) {
  const reduce = useReducedMotion();
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Comp>
  );
}

/* ── Section heading ────────────────────────────────────────────────────── */
export function SectionHeading({ eyebrow, title, intro, align = 'left', as: H = 'h2', className = '' }: { eyebrow?: string; title: ReactNode; intro?: string; align?: 'left' | 'center'; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <Reveal className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <H className={H === 'h1' ? 'display' : 'h-section'}>{title}</H>
      {intro && <p className={`lede mt-6 max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>{intro}</p>}
    </Reveal>
  );
}

/* ── Page header used on inner pages ────────────────────────────────────── */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="container-x pt-14 pb-12 md:pt-24 md:pb-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Reveal>
            <p className="eyebrow mb-6">{eyebrow}</p>
            <h1 className="display">{title}</h1>
          </Reveal>
        </div>
        {intro && (
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="lede">{intro}</p>
          </Reveal>
        )}
      </div>
      {children}
    </header>
  );
}

/* ── Image with stable aspect ratio (no layout shift) ───────────────────── */
export function Img({ src, alt, ratio = '4/5', className = '', imgClassName = '', priority = false, position = 'center', zoom = true }: { src: string; alt: string; ratio?: string; className?: string; imgClassName?: string; priority?: boolean; position?: string; zoom?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative bg-surface ${zoom ? 'img-zoom' : 'overflow-hidden'} ${className}`} style={{ aspectRatio: ratio }}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete) setLoaded(true);
        }}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        style={{ objectPosition: position }}
      />
    </div>
  );
}

/* ── CTA buttons ────────────────────────────────────────────────────────── */
type BtnVariant = 'primary' | 'outline' | 'light' | 'forest';

export function WhatsAppButton({ template = 'general', vars, label = site.cta.enquireWhatsApp, variant = 'primary', className = '', icon = true }: { template?: TemplateKey; vars?: Record<string, string>; label?: string; variant?: BtnVariant; className?: string; icon?: boolean }) {
  return (
    <a href={waLink(template, vars)} target="_blank" rel="noopener noreferrer" className={`btn btn-${variant} ${className}`} data-cta={`whatsapp-${template}`}>
      {icon && <WhatsAppIcon className="size-[1.1rem]" />}
      {label}
    </a>
  );
}

export function CallButton({ label = site.cta.call, variant = 'outline', className = '' }: { label?: string; variant?: BtnVariant; className?: string }) {
  return (
    <a href={telLink()} className={`btn btn-${variant} ${className}`} data-cta="call">
      <PhoneIcon className="size-[1.05rem]" />
      {label}
    </a>
  );
}

export function DirectionsButton({ label = site.cta.getDirections, variant = 'outline', className = '' }: { label?: string; variant?: BtnVariant; className?: string }) {
  return (
    <a href={site.contact.directionsUrl} target="_blank" rel="noopener noreferrer" className={`btn btn-${variant} ${className}`} data-cta="directions">
      <PinIcon className="size-[1.05rem]" />
      {label}
    </a>
  );
}

export function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`link-u ${className}`}>
      {children}
      <ArrowIcon className="size-4" />
    </Link>
  );
}

/* ── Store-visit / CTA band ─────────────────────────────────────────────── */
export function CTASection({ eyebrow = site.storeVisitCta.eyebrow, title = site.storeVisitCta.title, body = site.storeVisitCta.body, template = 'storeVisit', vars, label = site.cta.bookVisit, tone = 'maroon', showCall = true }: { eyebrow?: string; title?: string; body?: string; template?: TemplateKey; vars?: Record<string, string>; label?: string; tone?: 'maroon' | 'forest'; showCall?: boolean }) {
  const bg = tone === 'forest' ? 'bg-secondary' : 'bg-primary';
  return (
    <section className={`${bg} text-on-primary`} aria-labelledby="cta-band-title">
      <div className="container-x grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow mb-5 !text-on-primary/80">{eyebrow}</p>
          <h2 id="cta-band-title" className="h-section">{title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-primary/85">{body}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <a href={waLink(template, vars)} target="_blank" rel="noopener noreferrer" className="btn bg-on-primary text-primary hover:bg-bg" data-cta={`whatsapp-${template}`}>
            <WhatsAppIcon className="size-[1.1rem]" />
            {label}
          </a>
          {showCall && <CallButton variant="light" />}
        </Reveal>
      </div>
    </section>
  );
}

/* ── Lazy mount when near viewport (used for the map iframe) ────────────── */
export function useNearViewport<T extends Element>(margin = '300px') {
  const ref = useRef<T | null>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    if (!('IntersectionObserver' in window)) return setNear(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [near, margin]);
  return { ref, near };
}

export function Divider({ className = '' }: { className?: string }) {
  return <hr className={`hairline border-t ${className}`} />;
}
