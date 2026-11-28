import { useEffect } from 'react';
import { site } from '../config/site.config';

/** Sets a per-page document title and description from config copy. */
export function useTitle(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${site.brand.name}` : site.seo.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description ?? site.seo.description);
  }, [title, description]);
}
