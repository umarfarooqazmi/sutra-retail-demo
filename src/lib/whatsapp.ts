import { site } from '../config/site.config';

type TemplateKey = keyof typeof site.whatsapp;

/** Fills {tokens} in a WhatsApp template. {brand} is always available. */
export function fillTemplate(key: TemplateKey, vars: Record<string, string> = {}): string {
  const all: Record<string, string> = { brand: site.brand.name, ...vars };
  return site.whatsapp[key].replace(/\{(\w+)\}/g, (_, k: string) => all[k] ?? '').replace(/\s+/g, ' ').trim();
}

/** Builds a wa.me deep link with a correctly URI-encoded message. */
export function waLink(key: TemplateKey = 'general', vars?: Record<string, string>): string {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(fillTemplate(key, vars))}`;
}

export function waLinkRaw(message: string): string {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const telLink = () => `tel:${site.contact.phoneDial}`;
export const mailLink = (subject: string, body: string) =>
  `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
