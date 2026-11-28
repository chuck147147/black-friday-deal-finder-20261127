import { discount, saving } from './data.js';
export const defaults = { search:'', category:'', store:'', discount:0, sort:'discount' };
export const state = { ...defaults };
export function filterDeals(deals, filters = state) {
  const query = filters.search.trim().toLowerCase();
  const signals = { 'NEW LOW':0, STRONG:1, ROUTINE:2 };
  const sorters = {
    discount: (a,b) => discount(b)-discount(a) || saving(b)-saving(a),
    saving: (a,b) => saving(b)-saving(a),
    price: (a,b) => a.price-b.price,
    signal: (a,b) => signals[a.signal]-signals[b.signal] || discount(b)-discount(a),
  };
  return deals.filter(d => (!query || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(query))
    && (!filters.category || d.category === filters.category)
    && (!filters.store || d.store === filters.store)
    && discount(d) >= Number(filters.discount)).sort(sorters[filters.sort] || sorters.discount);
}
