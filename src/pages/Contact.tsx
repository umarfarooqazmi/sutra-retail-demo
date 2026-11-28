import { useState, type FormEvent } from 'react';
import { site } from '../config/site.config';
import { PageHeader, Reveal } from '../components/ui';
import { MailIcon, PhoneIcon, PinIcon, SocialIcon, WhatsAppIcon } from '../components/Icons';
import { fillTemplate, mailLink, telLink, waLink, waLinkRaw } from '../lib/whatsapp';
import { useTitle } from '../lib/useTitle';

const field = 'mt-2 block w-full rounded-none border-0 border-b border-ink/40 bg-transparent px-0 py-3 text-base focus:border-primary focus:outline-none focus:ring-0 focus-visible:outline-none';

export default function Contact() {
  const p = site.pages.contact;
  const { contact } = site;
  useTitle(p.title, p.intro);
  const [form, setForm] = useState({ name: '', phone: '', interest: p.interests[0], message: '' });
  const [error, setError] = useState('');

  const compose = () =>
    fillTemplate('contactForm', {
      name: form.name.trim(),
      phoneLine: form.phone.trim() ? ` ${site.labels.phone}: ${form.phone.trim()}.` : '',
      interest: form.interest,
      message: form.message.trim(),
    });

  const send = (channel: 'whatsapp' | 'email') => (e?: FormEvent) => {
    e?.preventDefault();
    if (!form.name.trim()) {
      setError(p.required);
      document.getElementById('cf-name')?.focus();
      return;
    }
    setError('');
    const url = channel === 'whatsapp' ? waLinkRaw(compose()) : mailLink(p.emailSubject, compose());
    if (channel === 'whatsapp') window.open(url, '_blank', 'noopener,noreferrer');
    else window.location.href = url;
  };

  const rows = [
    { icon: <WhatsAppIcon className="size-5" />, label: site.labels.whatsapp, value: contact.phoneDisplay, href: waLink('general'), ext: true },
    { icon: <PhoneIcon className="size-5" />, label: site.cta.call, value: contact.phoneDisplay, href: telLink() },
    { icon: <MailIcon className="size-5" />, label: site.labels.email, value: contact.email, href: `mailto:${contact.email}` },
    { icon: <PinIcon className="size-5" />, label: site.pages.visit.addressTitle, value: `${contact.address.line1}, ${contact.address.line2}, ${contact.address.city} ${contact.address.postcode}`, href: contact.directionsUrl, ext: true },
  ];

  return (
    <>
      <PageHeader eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <section className="container-x grid gap-16 pb-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <ul className="divide-y hairline border-y">
            {rows.map((r) => (
              <li key={r.label}>
                <a href={r.href} {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-start gap-5 py-6">
                  <span className="mt-1 text-primary">{r.icon}</span>
                  <span>
                    <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] muted">{r.label}</span>
                    <span className="mt-1 block break-words font-heading text-[1.55rem] leading-snug transition-colors group-hover:text-primary">{r.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-3">
            {contact.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2.5 border hairline px-4 text-sm hover:border-primary hover:text-primary">
                  <SocialIcon label={s.label} className="size-4" />
                  {s.handle}
                  <span className="sr-only"> {site.labels.on} {s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={send('whatsapp')} noValidate className="bg-surface p-6 md:p-10" aria-describedby="cf-intro">
            <h2 className="font-heading text-[2.2rem] leading-none">{p.formTitle}</h2>
            <p id="cf-intro" className="mt-3 text-sm muted">{p.formIntro}</p>
            <div className="mt-8 grid gap-7 sm:grid-cols-2">
              <label className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em]">
                {p.fields.name} *
                <input id="cf-name" required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} aria-invalid={!!error} aria-describedby={error ? 'cf-error' : undefined} />
              </label>
              <label className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em]">
                {p.fields.phone}
                <input type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={field} />
              </label>
              <label className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] sm:col-span-2">
                {p.fields.interest}
                <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className={`${field} cursor-pointer`}>
                  {p.interests.map((i) => <option key={i}>{i}</option>)}
                </select>
              </label>
              <label className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] sm:col-span-2">
                {p.fields.message}
                <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} resize-y`} />
              </label>
            </div>
            {error && <p id="cf-error" role="alert" className="mt-5 text-sm font-semibold text-primary">{error}</p>}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button type="submit" className="btn btn-primary"><WhatsAppIcon className="size-[1.1rem]" />{p.sendWhatsApp}</button>
              <button type="button" onClick={() => send('email')()} className="btn btn-outline"><MailIcon className="size-[1.05rem]" />{p.sendEmail}</button>
            </div>
          </form>
        </Reveal>
      </section>
    </>
  );
}
