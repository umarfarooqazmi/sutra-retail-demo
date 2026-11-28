import { Link } from 'react-router-dom';
import { site } from '../config/site.config';
import type { Collection, Product } from '../data/catalogue';
import type { Brand } from '../data/content';
import { collectionName } from '../data/catalogue';
import { formatPrice } from '../lib/format';
import { waLink } from '../lib/whatsapp';
import { ArrowIcon, WhatsAppIcon } from './Icons';
import { Img } from './ui';

export function ProductCard({ product }: { product: Product }) {
  const price = formatPrice(product.price);
  const category = collectionName(product.collection);
  return (
    <article className="group flex h-full flex-col">
      <div className="relative">
        <Img src={product.image} alt={product.imageAlt} ratio="4/5" position="center 25%" />
        {product.tag && (
          <span className="absolute left-3 top-3 bg-bg/90 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-primary">{product.tag}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] muted">{category}</p>
        <h3 className="mt-2 font-heading text-[1.55rem] leading-tight">{product.name}</h3>
        {price ? (
          <p className="mt-1 font-heading text-xl text-primary">{price}</p>
        ) : (
          <p className="mt-1 font-heading text-lg italic text-primary">{site.labels.priceOnRequest}</p>
        )}
        <p className="mt-2 text-[0.95rem] leading-relaxed muted">{product.description}</p>
        <a
          href={waLink('product', { product: product.name, category })}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-12 items-center gap-2.5 pt-5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:text-ink"
          aria-label={`${site.cta.enquireWhatsApp}: ${product.name}`}
          data-cta="whatsapp-product"
        >
          <WhatsAppIcon className="size-[1.1rem]" />
          <span className="border-b border-current pb-0.5">{site.cta.enquireWhatsApp}</span>
        </a>
      </div>
    </article>
  );
}

export function CollectionCard({ collection, index, ratio = '3/4', to }: { collection: Collection; index?: number; ratio?: string; to?: string }) {
  return (
    <Link to={to ?? `/collections?category=${collection.id}`} className="group block" aria-label={collection.name}>
      <div className="relative">
        <Img src={collection.image} alt={collection.imageAlt} ratio={ratio} position="center 30%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-bg md:p-7">
          <div>
            {index != null && <p className="mb-2 font-heading text-lg italic text-bg/80">{String(index + 1).padStart(2, '0')}</p>}
            <h3 className="font-heading text-[1.7rem] leading-none md:text-[1.75rem] xl:text-[2.1rem]">{collection.name}</h3>
          </div>
          <span className="grid size-11 shrink-0 place-items-center border border-bg/60 transition-colors duration-500 group-hover:bg-bg group-hover:text-primary">
            <ArrowIcon className="size-4" />
          </span>
        </div>
      </div>
      <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed muted">{collection.description}</p>
    </Link>
  );
}

const wordmarkStyles: Record<Brand['style'], string> = {
  serif: 'font-heading font-semibold tracking-[0.02em]',
  'serif-italic': 'font-heading italic',
  sans: 'font-body font-semibold tracking-[-0.01em]',
  'sans-wide': 'font-body font-semibold uppercase tracking-[0.32em] !text-[0.8em]',
  mono: 'font-mono font-medium uppercase tracking-[0.2em] !text-[0.8em]',
};

/** Text wordmark for demo brands (no real trademarked logos). */
export function BrandWordmark({ brand, className = '' }: { brand: Brand; className?: string }) {
  return <span className={`whitespace-nowrap ${wordmarkStyles[brand.style]} ${className}`}>{brand.name}</span>;
}
