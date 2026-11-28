import { site, type FeatureKey } from '../config/site.config';

export function formatPrice(value?: number | null): string | null {
  if (value == null || !site.features.showPrices) return null;
  return `${site.currency.symbol}${value.toLocaleString(site.currency.locale)}`;
}

export const isEnabled = (feature?: FeatureKey) => (feature ? site.features[feature] : true);
