import { deals, discount, saving, comparisonGroups } from './data.js';
export const money = value => new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',minimumFractionDigits:2}).format(value);
export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const signalClass = d => d.signal === 'NEW LOW' ? 'low' : d.signal === 'STRONG' ? 'strong' : 'routine';
const signalLabel = d => d.signal === 'STRONG' ? 'STRONG PRICE' : d.signal === 'ROUTINE' ? 'ROUTINE SALE' : 'NEW LOW';
export function comparisons(deal) {
  const group = comparisonGroups.find(group => group.includes(deal.id)) || [];
  return group.filter(id => id !== deal.id).map(id => {
    const other = deals.find(d => d.id === id);
    const variant = id.includes('pink') ? ' · Matte Pink' : deal.id.includes('pink') ? ' · black/white' : '';
    return `<a href="#/deal/${other.id}">Also at ${other.store} for ${money(other.price)}${variant}</a>`;
  }).join('');
}
export function renderCard(deal, featured = false, detail = false) {
  const d = deal;
  return `<article class="deal-card ${featured ? 'featured' : ''} ${detail ? 'detail-card' : ''}" data-deal="${d.id}">
    <div class="card-top"><span class="store-chip">${d.store}</span><span class="category">${escapeHTML(d.category)}</span></div>
    <${detail ? 'h1' : 'h3'}><a href="#/deal/${d.id}">${escapeHTML(d.title)}</a></${detail ? 'h1' : 'h3'}>
    <div class="price-row"><span class="price">${money(d.price)}</span><s>${money(d.was)}</s></div>
    <div class="savings"><span class="discount">${discount(d)}% OFF</span><span>Save ${money(saving(d))}</span></div>
    <div class="assessment"><span class="signal ${signalClass(d)}">${signalLabel(d)}</span><p>${escapeHTML(d.evidence)}</p></div>
    <div class="comparison">${comparisons(d)}</div>
    <div class="card-bottom"><div class="timing"><span>Ends ${d.ends}</span><span>Checked 28 Nov 2026</span></div>
    <p class="source"><strong>Source:</strong> ${escapeHTML(d.source)}</p>
    <a class="store-link" href="${escapeHTML(d.url)}" target="_blank" rel="noopener">View at ${d.store} <span aria-hidden="true">→</span></a></div>
  </article>`;
}
export function renderGrid(items) {
  return items.length ? items.map(d => renderCard(d)).join('') : '<div class="empty"><h3>No deals match just yet.</h3><p>Try a broader search or reset your filters to see the whole ledger.</p><button type="button" data-reset>Show all 35 deals</button></div>';
}
export function renderDetail(deal) {
  if (!deal) return '<div class="empty"><h1>That deal isn’t in the ledger.</h1><a href="#/">Back to all deals</a></div>';
  return `<a class="back-link" href="#/">← Back to the ledger</a><div class="detail-layout">${renderCard(deal,false,true)}<aside class="detail-notes"><p class="eyebrow">BEFORE YOU BUY</p><h2>The evidence behind the price.</h2><p>${escapeHTML(deal.evidence)}</p><hr><h3>Price record</h3><p>Usual price: ${money(deal.was)}<br>Checked price: ${money(deal.price)}<br>Checked 28 Nov 2026<br>Sale ends ${deal.ends} 2026.</p><p class="source">${escapeHTML(deal.source)}</p><p>Store links open the retailer’s search results. Select the matching model and configuration, then verify the final price and availability.</p></aside></div>`;
}
