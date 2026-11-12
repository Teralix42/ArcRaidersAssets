// Small progressive enhancements. All content is in the HTML and crawlable.
const button = document.querySelector('.nav-toggle');
const nav = document.querySelector('.mainnav');
if (button && nav) button.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  button.setAttribute('aria-expanded', String(open));
});
const search = document.querySelector('[data-gallery-search]');
const category = document.querySelector('[data-gallery-category]');
const resultsCount = document.querySelector('[data-results-count]');
const empty = document.querySelector('.no-results');
const normalize = (text) => text.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const cards = [...document.querySelectorAll('[data-gallery] .searchable')].map((element) => ({
  element,
  keywords: normalize(element.dataset.search || ''),
}));
function filterCards() {
  const q = normalize(search?.value || '');
  const cat = category?.value || '';
  let count = 0;
  for (const { element, keywords } of cards) {
    const visible = keywords.includes(q) && (!cat || element.dataset.category === cat);
    element.hidden = !visible;
    if (visible) count++;
  }
  if (resultsCount) resultsCount.textContent = String(count) + (count === 1 ? ' result' : ' results');
  if (empty) empty.hidden = count > 0;
}
if (search) search.addEventListener('input', filterCards);
if (category) category.addEventListener('change', filterCards);
if (search || category) filterCards();
