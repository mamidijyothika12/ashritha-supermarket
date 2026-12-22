import { describe, expect, it } from 'vitest';
import { stores } from '../lib/content';
const filterStores = (query: string) => stores.filter(store => `${store.name} ${store.area}`.toLowerCase().includes(query.toLowerCase().trim()));
describe('store directory search', () => {
  it('finds a store by name', () => { expect(filterStores('Demo Market A')).toHaveLength(1); });
  it('finds a store by area', () => { expect(filterStores('North District')[0].name).toBe('Demo Market B'); });
  it('returns no results for an unmatched query', () => { expect(filterStores('Atlantis')).toHaveLength(0); });
  it('ignores leading and trailing whitespace', () => { expect(filterStores('  demo market b  ')).toHaveLength(1); });
});
