import { deals, stores, categories, discount, saving } from './data.js';
import { state, defaults, filterDeals } from './filters.js';
import { money, escapeHTML, renderCard, renderGrid, renderDetail } from './render.js';
const $ = selector => document.querySelector(selector);
const total = deals.reduce((sum, d) => sum + Math.round(saving(d)*100), 0)/100;
$('#stats').innerHTML = `<span><b>${deals.length}</b> deals</span><span><b>${stores.length}</b> stores</span><span>up to <b>${Math.max(...deals.map(discount))}%</b> off</span><span><b>${money(total)}</b> total savings<small>Across all listed offers</small></span>`;
$('#featured').innerHTML = filterDeals(deals.filter(d => d.signal === 'NEW LOW')).slice(0,3).map(d => renderCard(d,true)).join('');
$('#store').insertAdjacentHTML('beforeend', stores.map(s => `<option>${s}</option>`).join(''));
$('#categories').innerHTML = ['',...categories].map(c => `<button type="button" data-category="${escapeHTML(c)}" aria-pressed="${c === ''}">${escapeHTML(c || 'All categories')}</button>`).join('');
function updateResults() {
  const items = filterDeals(deals);
  $('#grid').innerHTML = renderGrid(items);
  $('#count').textContent = `Showing ${items.length} of ${deals.length} deals`;
  document.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === state.category)));
}
function reset() {
  Object.assign(state, defaults);
  $('#filters').reset();
  updateResults();
}
$('#filters').addEventListener('submit', e => e.preventDefault());
for (const name of ['search','store','discount','sort']) {
  $(`#${name}`).addEventListener(name === 'search' ? 'input' : 'change', event => {
    state[name] = event.target.value;
    updateResults();
  });
}
$('#categories').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (button) { state.category = button.dataset.category; updateResults(); }
});
$('#reset').addEventListener('click', reset);
$('#grid').addEventListener('click', event => { if (event.target.closest('[data-reset]')) reset(); });
let listScroll = 0;
let wasDetail = false;
function route() {
  const match = location.hash.match(/^#\/deal\/([^/]+)$/);
  if (match) {
    if (!wasDetail) listScroll = window.scrollY;
    $('#detail-view').innerHTML = renderDetail(deals.find(d => d.id === match[1]));
    $('#list-view').hidden = true;
    $('#detail-view').hidden = false;
    wasDetail = true;
    window.scrollTo(0,0);
    $('#detail-view').focus({preventScroll:true});
  } else {
    $('#list-view').hidden = false;
    $('#detail-view').hidden = true;
    if (wasDetail) window.scrollTo(0,listScroll);
    wasDetail = false;
  }
}
document.addEventListener('click', event => {
  const card = event.target.closest('[data-deal]');
  if (card && !event.target.closest('a,button') && !window.getSelection()?.toString()) location.hash = `/deal/${card.dataset.deal}`;
});
window.addEventListener('hashchange',route);
updateResults();
route();
