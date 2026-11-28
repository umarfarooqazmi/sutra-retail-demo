import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { site, type NavItem } from '../config/site.config';
import { isEnabled } from '../lib/format';
import { telLink, waLink } from '../lib/whatsapp';
import { ChevronIcon, CloseIcon, MenuIcon, PhoneIcon, PinIcon, SocialIcon, WhatsAppIcon } from './Icons';

export const navItems: NavItem[] = site.nav.filter((n) => isEnabled(n.feature));

/* ── Logo ───────────────────────────────────────────────────────────────── */
export function Logo({ light = false }: { light?: boolean }) {
  const { logo, name, established } = site.brand;
  return (
    <Link to="/" aria-label={logo.alt} className="group inline-flex flex-col leading-none">
      {logo.image ? (
        <img src={logo.image} alt={logo.alt} className="h-9 w-auto" />
      ) : (
        <>
          <span className={`whitespace-nowrap font-heading text-[1.6rem] font-semibold tracking-[0.08em] md:text-[1.75rem] ${light ? 'text-bg' : 'text-ink'}`}>{name}</span>
          <span className={`mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.32em] ${light ? 'text-bg/70' : 'text-primary'}`}>{established}</span>
        </>
      )}
    </Link>
  );
}

/* ── Header / navigation ────────────────────────────────────────────────── */
function MoreMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const active = items.some((i) => pathname.startsWith(i.to));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!items.length) return null;
  return (
    <div ref={ref} className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        className={`nav-link inline-flex items-center gap-1.5 py-2 ${active ? 'text-primary' : ''}`}
      >
        {site.moreLabel}
        <ChevronIcon className={`size-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <m.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="absolute right-0 top-full min-w-56 border hairline bg-bg py-3 shadow-[0_20px_40px_-24px_rgba(37,35,33,.45)]"
          >
            {items.map((i) => (
              <li key={i.to}>
                <NavLink to={i.to} className={({ isActive }) => `block px-6 py-2.5 font-heading text-xl transition-colors hover:text-primary ${isActive ? 'text-primary italic' : ''}`}>
                  {i.label}
                </NavLink>
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const primary = navItems.filter((n) => !n.more);
  const more = navItems.filter((n) => n.more);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-500 ${scrolled || open ? 'border-b hairline bg-bg' : 'border-b border-transparent bg-bg'}`}>
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
        <Logo />
        <nav aria-label={site.labels.primaryNav} className="hidden items-center gap-6 lg:flex xl:gap-8">
          <ul className="flex items-center gap-6 xl:gap-8">
            {primary.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `nav-link relative whitespace-nowrap py-2 ${isActive ? 'text-primary' : ''}`}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <MoreMenu items={more} />
          <a href={waLink('storeVisit')} target="_blank" rel="noopener noreferrer" className="btn btn-primary !hidden !min-h-11 !px-5 xl:!inline-flex">
            {site.cta.bookVisit}
          </a>
        </nav>
        <button type="button" className="-mr-2 grid size-12 place-items-center lg:hidden" aria-label={open ? site.a11y.closeMenu : site.a11y.openMenu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-bg md:top-20 lg:hidden"
          >
            <nav aria-label={site.labels.mobileNav} className="container-x flex min-h-full flex-col pb-[calc(6rem+env(safe-area-inset-bottom))] pt-6">
              <ul className="divide-y hairline border-y">
                {navItems.map((n, i) => (
                  <m.li key={n.to} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.4 }}>
                    <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `flex items-baseline justify-between py-3.5 font-heading text-[2rem] leading-tight ${isActive ? 'text-primary italic' : ''}`}>
                      {n.label}
                      <span className="font-body text-xs muted">{String(i + 1).padStart(2, '0')}</span>
                    </NavLink>
                  </m.li>
                ))}
              </ul>
              <div className="mt-8 space-y-2 text-sm muted">
                <p>{site.contact.address.line1}, {site.contact.address.line2}</p>
                <p>{site.contact.hours[0].days}: {site.contact.hours[0].time}</p>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ── Footer ─────────────────────────────────────────────────────────────── */
export function Footer() {
  const { contact, footer, brand } = site;
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-bg">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-xs leading-relaxed text-bg/70">{footer.blurb}</p>
          <p className="mt-6 font-heading text-xl italic text-bg/85">{brand.tagline}</p>
        </div>
        <div className="lg:col-span-3">
          <h2 className="eyebrow !text-accent mb-5">{footer.explore}</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.95rem] text-bg/80">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="inline-block py-0.5 transition-colors hover:text-bg">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="eyebrow !text-accent mb-5">{footer.visit}</h2>
          <address className="not-italic leading-relaxed text-bg/80">
            {contact.address.line1}<br />
            {contact.address.line2}<br />
            {contact.address.city} {contact.address.postcode}
          </address>
          <ul className="mt-4 space-y-1.5 text-[0.95rem] text-bg/80">
            <li><a className="hover:text-bg" href={telLink()}>{contact.phoneDisplay}</a></li>
            <li><a className="hover:text-bg" href={waLink('general')} target="_blank" rel="noopener noreferrer">{site.labels.whatsapp}</a></li>
            <li><a className="break-all hover:text-bg" href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h2 className="eyebrow !text-accent mb-5">{footer.follow}</h2>
          <ul className="space-y-2.5">
            {contact.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-bg/80 hover:text-bg">
                  <SocialIcon label={s.label} className="size-[1.15rem]" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-bg/15">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-bg/55 md:flex-row md:items-center md:justify-between lg:pr-48">
          <p>© {year} {brand.name} {footer.rights}</p>
          <p>{footer.demoNote}</p>
          <Link to="/about#credits" className="underline-offset-4 hover:text-bg hover:underline">{footer.credits}</Link>
        </div>
      </div>
    </footer>
  );
}

/* ── Conversion: mobile action bar + desktop floating button ────────────── */
export function MobileActionBar() {
  const { features, cta, a11y } = site;
  const cols = features.showDirectionsInMobileBar ? 'grid-cols-3' : 'grid-cols-2';
  return (
    <nav aria-label={a11y.actionBar} className="fixed inset-x-0 bottom-0 z-50 border-t hairline bg-bg/97 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_30px_-20px_rgba(37,35,33,.5)] lg:hidden">
      <div className={`grid ${cols} divide-x hairline`}>
        <a href={waLink('general')} target="_blank" rel="noopener noreferrer" className="flex h-16 flex-col items-center justify-center gap-1 bg-primary text-on-primary" data-cta="bar-whatsapp">
          <WhatsAppIcon className="size-5" />
          <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em]">{cta.whatsapp}</span>
        </a>
        <a href={telLink()} className="flex h-16 flex-col items-center justify-center gap-1" data-cta="bar-call">
          <PhoneIcon className="size-5" />
          <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em]">{cta.call}</span>
        </a>
        {features.showDirectionsInMobileBar && (
          <a href={site.contact.directionsUrl} target="_blank" rel="noopener noreferrer" className="flex h-16 flex-col items-center justify-center gap-1" data-cta="bar-directions">
            <PinIcon className="size-5" />
            <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em]">{cta.directions}</span>
          </a>
        )}
      </div>
    </nav>
  );
}

export function FloatingWhatsApp() {
  if (!site.features.showFloatingWhatsApp) return null;
  return (
    <a
      href={waLink('general')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={site.a11y.whatsappFloating}
      className="group fixed bottom-8 right-8 z-40 hidden items-center gap-3 bg-secondary py-3.5 pl-4 pr-5 text-on-primary shadow-[0_18px_40px_-18px_rgba(37,35,33,.7)] transition-colors duration-300 hover:bg-primary lg:inline-flex"
      data-cta="floating-whatsapp"
    >
      <WhatsAppIcon className="size-5" />
      <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em]">{site.cta.whatsapp}</span>
    </a>
  );
}

/* ── Page shell ─────────────────────────────────────────────────────────── */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="grain flex min-h-dvh flex-col pb-actionbar">
      <a href="#main" className="sr-only z-[60] bg-primary px-4 py-3 text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {site.a11y.skip}
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileActionBar />
      <FloatingWhatsApp />
    </div>
  );
}
