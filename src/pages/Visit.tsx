import { site } from '../config/site.config';
import { CallButton, CTASection, DirectionsButton, Img, PageHeader, Reveal, useNearViewport, WhatsAppButton } from '../components/ui';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../components/Icons';
import { telLink, waLink } from '../lib/whatsapp';
import { useTitle } from '../lib/useTitle';

export function MapEmbed({ className = '' }: { className?: string }) {
  const v = site.pages.visit;
  const { ref, near } = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref} className={`relative overflow-hidden bg-surface ${className}`}>
      <p className="absolute inset-0 grid place-items-center text-sm muted">{v.mapLoading}</p>
      {near && (
        <iframe
          title={v.mapTitle}
          src={site.contact.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[15%]"
          allowFullScreen
        />
      )}
    </div>
  );
}

export default function Visit() {
  const v = site.pages.visit;
  const { address, hours, hoursNote, phoneDisplay, email } = site.contact;
  useTitle(v.title, v.intro);
  return (
    <>
      <PageHeader eyebrow={v.eyebrow} title={v.title} intro={v.intro} />

      <section className="container-x pb-20" aria-label={v.addressTitle}>
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <MapEmbed className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[34rem]" />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="divide-y hairline border-y">
              <div className="py-7">
                <h2 className="eyebrow mb-4 flex items-center gap-2"><PinIcon className="size-4" />{v.addressTitle}</h2>
                <address className="font-heading text-[1.7rem] not-italic leading-snug">
                  {address.line1}<br />{address.line2}<br />{address.city} {address.postcode}
                </address>
                <p className="mt-3 text-sm muted">{address.landmark}</p>
                <DirectionsButton variant="primary" className="mt-6 w-full sm:w-auto" />
              </div>
              <div className="py-7">
                <h2 className="eyebrow mb-4 flex items-center gap-2"><ClockIcon className="size-4" />{v.hoursTitle}</h2>
                <dl className="space-y-2">
                  {hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-6">
                      <dt>{h.days}</dt>
                      <dd className="text-right font-semibold">{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm muted">{hoursNote}</p>
              </div>
              <div className="py-7">
                <h2 className="eyebrow mb-4">{v.contactTitle}</h2>
                <ul className="space-y-3">
                  <li><a href={telLink()} className="inline-flex min-h-11 items-center gap-3 hover:text-primary"><PhoneIcon className="size-5" />{phoneDisplay}</a></li>
                  <li><a href={waLink('general')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 hover:text-primary"><WhatsAppIcon className="size-5" />{site.labels.whatsapp}</a></li>
                  <li><a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-3 break-all hover:text-primary"><MailIcon className="size-5" />{email}</a></li>
                </ul>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <WhatsAppButton template="storeVisit" label={site.cta.bookVisit} />
                  <CallButton />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-24" aria-label={site.labels.storePhotos}>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
          <Reveal className="col-span-2 md:col-span-7"><Img src={v.images[0].src} alt={v.images[0].alt} ratio="16/11" /></Reveal>
          <Reveal delay={0.08} className="md:col-span-5"><Img src={v.images[1].src} alt={v.images[1].alt} ratio="4/5" /></Reveal>
          <Reveal delay={0.12} className="md:col-span-5 md:col-start-3 md:-mt-24"><Img src={v.images[2].src} alt={v.images[2].alt} ratio="4/5" /></Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
