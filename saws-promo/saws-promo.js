'use strict';
// Shared equipment header controls, local cart, comparison bar, request modal and subtle blade motion.
const dialog = document.querySelector('#dialog');
const content = dialog.querySelector('.dialog-content');
const COMMERCIAL_TERMS = 'Счёт по реквизитам юрлица или ИП · Отгрузка со склада в Кемерово и Люберцах · Доставка ТК по РФ';
const escapeText = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const formatPrice = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';

function open(html) {
 content.innerHTML = html;
 if (!dialog.open) dialog.showModal();
 dialog.scrollTop = 0;
}

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
 if (e.target !== dialog) return;
 const r = dialog.getBoundingClientRect();
 if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});

let cart = [];
function loadCart() {
 try {
  const value = JSON.parse(localStorage.getItem('krom-cart') || '[]');
  cart = Array.isArray(value)
   ? value.filter(p => p && typeof p.name === 'string' && Number.isFinite(p.price) && Number.isInteger(p.quantity) && p.quantity > 0)
   : [];
 } catch {
  cart = [];
 }
}
function refreshBadge() {
 const count = cart.reduce((sum, p) => sum + p.quantity, 0);
 const badge = document.querySelector('.cart-count');
 badge.hidden = !count;
 badge.textContent = count;
}
function cartChanged() {
 refreshBadge();
 window.dispatchEvent(new Event('krom-cart-changed'));
}
function saveCart() {
 try { localStorage.setItem('krom-cart', JSON.stringify(cart)); } catch {}
 cartChanged();
}
function hasItems(items) {
 return items.length > 0 && items.every(p => cart.some(item => item.name === p.title && item.quantity > 0));
}

function getRequestContext() {
 loadCart();
 if (cart.length > 0) {
  return {
   source: 'cart',
   label: 'Состав корзины',
   items: cart.map(p => ({ name: p.name, quantity: p.quantity, price: p.price })),
   total: cart.reduce((sum, p) => sum + p.price * p.quantity, 0)
  };
 }
 const picker = window.KromPromo?.getPickerSelection?.();
 if (picker && Array.isArray(picker.items) && picker.items.length > 0) {
  return {
   source: 'picker',
   label: 'Выбрано в подборщике' + (picker.machine ? ' · ' + picker.machine : ''),
   items: picker.items.map(p => ({ name: p.title, quantity: 1, price: p.price })),
   total: picker.total
  };
 }
 return { source: 'none', label: '', items: [], total: 0 };
}

function showCart() {
 loadCart();
 const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
 open(
  '<h2>Корзина</h2>' +
  (cart.length
   ? cart.map((p, i) => '<div class="promo-cart-row"><p><strong>' + escapeText(p.name) + '</strong><br>' + p.quantity + ' шт. · ' + formatPrice(p.price * p.quantity) + '</p><button type="button" class="text-link" data-cart-remove="' + i + '">Убрать</button></div>').join('') +
     '<p class="promo-cart-total"><strong>Итого: ' + formatPrice(total) + '</strong></p>' +
     '<p class="promo-cart-terms">' + COMMERCIAL_TERMS + '</p>' +
     '<div class="promo-cart-actions"><button type="button" class="button" data-dialog="order">Получить счёт</button><button type="button" class="button promo-button-secondary" data-dialog="engineer">Вопрос инженеру</button></div>'
   : '<p>В корзине пока нет товаров.</p><a class="button" href="saws.html">Выбрать пилы</a>')
 );
}

function showRequestDialog(mode) {
 const ctx = getRequestContext();
 const titles = {
  order: 'Получить счёт на пилы',
  engineer: 'Вопрос инженеру КРОМ',
  contact: 'Получить счёт или спросить инженера'
 };
 const leads = {
  order: 'Оставьте телефон или email. Подготовим счёт на выбранные позиции и уточним наличие на складе.',
  engineer: 'Укажите контакты и параметры раскроя. Инженер подберёт пару пил и режим подачи.',
  contact: 'Оставьте телефон или email. Поможем подобрать пилы или выставим счёт по реквизитам.'
 };
 const summaryMarkup = ctx.items.length
  ? `<div class="promo-dialog-summary">
      <p class="promo-dialog-summary-label">${escapeText(ctx.label)}</p>
      <ul class="promo-dialog-summary-list">${ctx.items.map(item => `<li><span>${escapeText(item.name)} × ${item.quantity}</span><b>${formatPrice(item.price * item.quantity)}</b></li>`).join('')}</ul>
      <p class="promo-dialog-summary-total"><span>Итого</span><strong>${formatPrice(ctx.total)}</strong></p>
     </div>`
  : '<p class="promo-dialog-empty">Позиции пока не выбраны. Можете указать серию пилы или модель станка в комментарии.</p>';

 open(`<h2>${escapeText(titles[mode] || titles.contact)}</h2>
  <p>${escapeText(leads[mode] || leads.contact)}</p>
  ${summaryMarkup}
  <form class="promo-request-form" data-request-mode="${escapeText(mode)}">
   <label class="promo-field">
    <span>Телефон или Email *</span>
    <input type="text" name="contact" required placeholder="+7 (900) 000-00-00 или mail@company.ru" autocomplete="tel">
   </label>
   <label class="promo-field">
    <span>ИНН или компания (необязательно)</span>
    <input type="text" name="inn" placeholder="ИНН для счёта или название производства">
   </label>
   <label class="promo-field">
    <span>Комментарий или модель станка (необязательно)</span>
    <textarea name="comment" rows="3" placeholder="Например: форматно-раскроечный станок, ЛДСП 16 мм"></textarea>
   </label>
   <p class="promo-cart-terms">${COMMERCIAL_TERMS}</p>
   <div class="promo-cart-actions">
    <button type="submit" class="button">${mode === 'engineer' ? 'Отправить вопрос' : 'Получить счёт'}</button>
    <a class="promo-phone-fallback" href="tel:88005005920">8 (800) 500-59-20</a>
   </div>
  </form>`);
}

let lastSubmissionText = '';
content.addEventListener('submit', e => {
 const form = e.target.closest('.promo-request-form');
 if (!form) return;
 e.preventDefault();
 const contactInput = form.elements.contact;
 const contactVal = contactInput.value.trim();
 if (!contactVal) {
  contactInput.focus();
  return;
 }
 const innVal = form.elements.inn.value.trim();
 const commentVal = form.elements.comment.value.trim();
 const mode = form.dataset.requestMode || 'order';
 const ctx = getRequestContext();
 const lines = [
  mode === 'engineer' ? 'Вопрос инженеру КРОМ' : 'Запрос счёта КРОМ',
  'Контакт: ' + contactVal,
  innVal ? 'ИНН / компания: ' + innVal : '',
  commentVal ? 'Комментарий: ' + commentVal : '',
  ctx.items.length ? 'Состав: ' + ctx.items.map(i => `${i.name} (${i.quantity} шт. · ${formatPrice(i.price * i.quantity)})`).join('; ') : '',
  ctx.items.length ? 'Итого: ' + formatPrice(ctx.total) : ''
 ].filter(Boolean);
 lastSubmissionText = lines.join('\n');

 open(`<h2>${mode === 'engineer' ? 'Вопрос принят' : 'Заявка на счёт принята'}</h2>
  <p>Заявка сформирована. В рабочем сайте она уходит менеджеру КРОМ автоматически.</p>
  <div class="promo-dialog-summary">
   <p><strong>Контакт:</strong> ${escapeText(contactVal)}</p>
   ${innVal ? `<p><strong>ИНН / компания:</strong> ${escapeText(innVal)}</p>` : ''}
   ${commentVal ? `<p><strong>Комментарий:</strong> ${escapeText(commentVal)}</p>` : ''}
   ${ctx.items.length ? `<ul class="promo-dialog-summary-list">${ctx.items.map(item => `<li><span>${escapeText(item.name)} × ${item.quantity}</span><b>${formatPrice(item.price * item.quantity)}</b></li>`).join('')}</ul><p class="promo-dialog-summary-total"><span>Итого</span><strong>${formatPrice(ctx.total)}</strong></p>` : ''}
  </div>
  <p class="promo-cart-terms">${COMMERCIAL_TERMS}</p>
  <div class="promo-cart-actions">
   <button type="button" class="button" data-copy-submission>Скопировать заявку</button>
   <button type="button" class="button promo-button-secondary" data-dialog-close>Закрыть</button>
  </div>
  <p class="promo-confirm-phone">Срочные вопросы: <a href="tel:88005005920">8 (800) 500-59-20</a> (Пн–пт, 05:00–18:00 МСК)</p>`);
});

loadCart();
refreshBadge();

window.KromPromo = {
 hasItems,
 addProducts(items) {
  loadCart();
  if (items.some(p => (cart.find(item => item.name === p.title)?.quantity || 0) + 1 > p.stock)) return { ok: false };
  items.forEach(p => {
   const existing = cart.find(item => item.name === p.title);
   if (existing) existing.quantity++;
   else cart.push({ name: p.title, price: p.price, quantity: 1 });
  });
  saveCart();
  return { ok: true };
 },
 viewCart: showCart
};

const { products, machines } = JSON.parse(document.querySelector('#picker-data').textContent);
const productById = new Map(products.map(product => [product.id, product]));
const machineNameById = new Map((machines || []).map(m => [m.id, m.name]));
const toast = document.querySelector('.toast');
let toastTimer;
function showPromoToast(message) {
 toast.textContent = message;
 toast.hidden = false;
 clearTimeout(toastTimer);
 toastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
}

function loadSelection(key) {
 try {
  const entries = JSON.parse(localStorage.getItem(key) || '[]');
  return new Set(Array.isArray(entries) ? entries.map(String) : []);
 } catch {
  return new Set();
 }
}
function saveSelection(key, set) {
 try { localStorage.setItem(key, JSON.stringify([...set])); } catch {}
}
function updateSelection(key, id, selected) {
 const entries = loadSelection(key);
 if (selected) entries.add(String(id));
 else entries.delete(String(id));
 saveSelection(key, entries);
 return entries;
}

const compareKey = 'krom-saws-compare';
const compareBar = document.querySelector('.saws-compare-bar');
const compareCountEl = document.querySelector('#promo-compare-count');

function syncCompareUI() {
 const selected = loadSelection(compareKey);
 document.querySelectorAll('[data-client-compare]').forEach(input => {
  input.checked = selected.has(String(input.dataset.clientCompare));
 });
 if (compareBar && compareCountEl) {
  compareCountEl.textContent = selected.size;
  compareBar.hidden = selected.size === 0;
 }
}

function showPromoComparison() {
 const selectedIds = [...loadSelection(compareKey)];
 if (!selectedIds.length) {
  showPromoToast('Выберите пилы для сравнения');
  return;
 }
 const list = selectedIds.map(id => productById.get(id)).filter(Boolean);
 const missing = selectedIds.filter(id => !productById.has(id));
 if (!list.length) {
  open(`<h2>Сравнение пил</h2><p>Выбранные позиции (${selectedIds.length}) находятся в полном каталоге.</p><a class="button" href="saws.html">Открыть в каталоге</a>`);
  return;
 }
 const rows = [
  ['Серия', p => p.series],
  ['Материал зуба', p => p.material],
  ['Станок', p => machineNameById.get(p.machine) || p.machine],
  ['Диаметр / посадка', p => `${p.diameter} × ${p.bore} мм`],
  ['Число зубьев', p => `Z ${p.teeth}`],
  ['Ширина пропила', p => p.kerf ? `${p.kerf} мм` : 'Уточнить у инженера'],
  ['Подрезная пила', p => p.withoutScoring ? 'Не требуется' : 'Нужна пара'],
  ['Наличие', p => p.stock > 0 ? `В наличии (${p.stock} шт.)` : 'Под заказ'],
  ['Цена', p => formatPrice(p.price)]
 ];
 open(`<h2>Сравнение выбранных пил</h2>
  <div class="promo-comparison">
   <table>
    <thead><tr><th>Параметр</th>${list.map(p => `<th><a href="${escapeText(p.url)}">${escapeText(p.title)}</a></th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label, getter]) => `<tr><th>${escapeText(label)}</th>${list.map(p => `<td>${escapeText(getter(p))}</td>`).join('')}</tr>`).join('')}</tbody>
   </table>
  </div>
  ${missing.length ? `<p class="promo-cart-terms">Ещё ${missing.length} поз. из полного каталога доступны на странице каталога.</p>` : ''}
  <div class="promo-cart-actions">
   <a class="button" href="saws.html">Открыть в каталоге</a>
   <button type="button" class="button promo-button-secondary" data-promo-compare-clear>Очистить сравнение</button>
  </div>`);
}

const seriesShowcase = document.querySelector('.saw-series');
if (seriesShowcase) {
 const favoriteKey = 'krom-favorite-products';
 for (const button of seriesShowcase.querySelectorAll('[data-favorite]')) {
  button.setAttribute('aria-pressed', String(loadSelection(favoriteKey).has(button.dataset.favorite)));
  button.addEventListener('click', () => {
   const selected = button.getAttribute('aria-pressed') !== 'true';
   updateSelection(favoriteKey, button.dataset.favorite, selected);
   button.setAttribute('aria-pressed', String(selected));
   showPromoToast(selected ? 'Товар добавлен в избранное' : 'Товар убран из избранного');
  });
 }
 for (const input of seriesShowcase.querySelectorAll('[data-client-compare]')) {
  input.addEventListener('change', () => {
   updateSelection(compareKey, input.dataset.clientCompare, input.checked);
   syncCompareUI();
   showPromoToast(input.checked ? 'Товар сохранён для сравнения' : 'Товар убран из сравнения');
  });
 }
 seriesShowcase.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const link = button.closest('.client-product-card').querySelector('.client-product-image');
  const product = productById.get(button.dataset.productId) || products.find(item => item.url === link.getAttribute('href'));
  if (!product) return;
  const { ok } = window.KromPromo.addProducts([product]);
  showPromoToast(ok ? 'Пила добавлена в корзину' : 'Доступное количество уже в корзине');
 });
}
syncCompareUI();

const readyKits = document.querySelector('.saw-kits');
if (readyKits) {
 const tabs = Array.from(readyKits.querySelectorAll('[role="tab"]'));
 const tablist = readyKits.querySelector('[role="tablist"]');
 const kitButtons = new Map(Array.from(readyKits.querySelectorAll('[data-kit-products]'), button => [
  button, button.dataset.kitProducts.split(' ').map(id => productById.get(id))
 ]));
 for (const tab of tabs) {
  tab.addEventListener('click', () => {
   for (const candidate of tabs) {
    const selected = candidate === tab;
    candidate.setAttribute('aria-selected', String(selected));
    candidate.tabIndex = selected ? 0 : -1;
    document.getElementById(candidate.getAttribute('aria-controls')).hidden = !selected;
   }
  });
 }
 tablist.addEventListener('keydown', event => {
  const current = tabs.indexOf(event.target);
  if (current === -1) return;
  const targets = {
   ArrowLeft: (current + tabs.length - 1) % tabs.length,
   ArrowRight: (current + 1) % tabs.length,
   Home: 0,
   End: tabs.length - 1
  };
  const next = targets[event.key];
  if (next === undefined) return;
  event.preventDefault();
  tabs[next].click();
  tabs[next].focus();
 });
 function updateKitButtons() {
  for (const [button, items] of kitButtons) {
   const inCart = window.KromPromo.hasItems(items);
   const action = inCart ? 'В корзине' : 'В корзину';
   button.textContent = inCart ? action + ' ✓' : action;
   button.setAttribute('aria-label', action + ' ' + items[0].series);
  }
 }
 for (const [button, items] of kitButtons) {
  button.addEventListener('click', () => {
   if (window.KromPromo.hasItems(items)) {
    window.KromPromo.viewCart();
    return;
   }
   const { ok } = window.KromPromo.addProducts(items);
   const success = items.length > 1 || items[0].kind === 'kit' ? 'Комплект добавлен в корзину' : 'Пила добавлена в корзину';
   showPromoToast(ok ? success : 'Доступное количество уже в корзине');
  });
 }
 window.addEventListener('krom-cart-changed', updateKitButtons);
 updateKitButtons();
}

window.addEventListener('storage', e => {
 if (e.key === 'krom-cart') { loadCart(); cartChanged(); }
 if (e.key === compareKey) syncCompareUI();
});

document.addEventListener('click', e => {
 const remove = e.target.closest('[data-cart-remove]');
 if (remove) { cart.splice(Number(remove.dataset.cartRemove), 1); saveCart(); showCart(); return; }
 if (e.target.closest('[data-promo-compare-show]')) { showPromoComparison(); return; }
 if (e.target.closest('[data-promo-compare-clear]')) {
  saveSelection(compareKey, new Set());
  syncCompareUI();
  if (dialog.open && content.querySelector('.promo-comparison')) dialog.close();
  showPromoToast('Список сравнения очищен');
  return;
 }
 if (e.target.closest('[data-copy-submission]') && lastSubmissionText) {
  navigator.clipboard?.writeText(lastSubmissionText).then(
   () => showPromoToast('Текст заявки скопирован'),
   () => showPromoToast('Скопируйте данные заявки из окна')
  );
  return;
 }
 if (e.target.closest('[data-dialog-close]')) { dialog.close(); return; }
 const action = e.target.closest('[data-dialog]');
 if (!action) return;
 switch (action.dataset.dialog) {
  case 'order':
   e.preventDefault();
   showRequestDialog('order');
   break;
  case 'engineer':
   e.preventDefault();
   showRequestDialog('engineer');
   break;
  case 'selection':
  case 'contact':
   e.preventDefault();
   showRequestDialog('contact');
   break;
  case 'search':
   location.href = 'saws.html#catalog';
   break;
  case 'account':
   open('<h2>Личный кабинет</h2><p>Личный кабинет доступен на сайте КРОМ.</p><a class="button" href="https://krom.devbitrix.atwinta.site/">Перейти на сайт КРОМ</a>');
   break;
  case 'cart':
   showCart();
   break;
  default:
   showRequestDialog('contact');
 }
});

// Observe the shared shell for the anchored picker and its section-contained summary.
const sharedHeader = document.querySelector('.header');
const sharedCrumbs = document.querySelector('.breadcrumbs');
const fitShell = () => {
 document.documentElement.style.setProperty('--promo-shell-height', `${sharedHeader.getBoundingClientRect().height + sharedCrumbs.getBoundingClientRect().height}px`);
 document.documentElement.style.setProperty('--picker-sticky-top', `${sharedHeader.getBoundingClientRect().height + 16}px`);
};
const shellObserver = new ResizeObserver(fitShell);
shellObserver.observe(sharedHeader);
shellObserver.observe(sharedCrumbs);
fitShell();

window.KromPromo.scrollToPicker = () => {
 const heading = document.querySelector('.picker-heading');
 if (!heading) return;
 const top = heading.getBoundingClientRect().top + scrollY - sharedHeader.getBoundingClientRect().height - 16;
 window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
};
document.querySelector('.hero-actions a[href="#pick"]')?.addEventListener('click', e => {
 e.preventDefault();
 window.KromPromo.scrollToPicker();
 (document.querySelector('#picker-panel .picker-step.is-current .picker-step-title') || document.querySelector('#picker-panel [data-picker-edit]'))?.focus({ preventScroll: true });
});

// Hero GSAP entrance, scroll-driven steel inertia, anatomy inspector, Before/After slider and series selector.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const bladeScroll = document.querySelector('.blade-scroll');
const bladeCutout = document.querySelector('.blade-cutout');

function initSawsMotion() {
 if (reducedMotion.matches || !window.gsap || !window.ScrollTrigger) return;
 const gsap = window.gsap;
 const ScrollTrigger = window.ScrollTrigger;
 gsap.registerPlugin(ScrollTrigger);

 gsap.from('.hero-copy > *', {
  y: 18,
  opacity: 0,
  duration: 0.55,
  stagger: 0.08,
  ease: 'power3.out',
  clearProps: 'transform,opacity'
 });
 gsap.from('.hero-facts > *', {
  y: 18,
  opacity: 0,
  duration: 0.55,
  stagger: 0.08,
  delay: 0.1,
  ease: 'power3.out',
  clearProps: 'transform,opacity'
 });

 if (bladeCutout) {
  gsap.fromTo(bladeCutout, { scale: 0.94 }, {
   scale: 1,
   duration: 0.9,
   ease: 'power3.out',
   transformOrigin: '50% 48.78%'
  });
 }

 if (bladeScroll) {
  const bladeSpin = gsap.to(bladeScroll, {
   rotation: '+=360',
   duration: 56,
   ease: 'none',
   repeat: -1,
   transformOrigin: '50% 48.78%'
  });
  ScrollTrigger.create({
   trigger: '.promo-hero',
   start: 'top bottom',
   end: 'bottom top',
   onEnter: () => bladeSpin.play(),
   onEnterBack: () => bladeSpin.play(),
   onLeave: () => bladeSpin.pause(),
   onLeaveBack: () => bladeSpin.pause()
  });
 }

 gsap.utils.toArray('.saw-kit-card, .saw-benefits-list li').forEach((el, idx) => {
  gsap.from(el, {
   y: 20,
   opacity: 0,
   duration: 0.5,
   delay: (idx % 4) * 0.05,
   ease: 'power2.out',
   clearProps: 'transform,opacity',
   scrollTrigger: { trigger: el, start: 'top 86%', once: true }
  });
 });
}
window.addEventListener('DOMContentLoaded', initSawsMotion);

// Interactive saw anatomy with right-side engineering inspector & leader line.
const ANATOMY_ITEMS = [
 { key: 'slots', x: 50, y: 10, title: 'Компенсационные пазы', desc: 'Лазерные пазы с медными и полимерными вставками гасят вибрацию и шум диска на рабочих оборотах.' },
 { key: 'bore', x: 50, y: 41.5, title: 'Ø d · посадочное отверстие', desc: 'Посадка 30 мм под вал форматного станка или 25,4 мм под станки серии UNIT.' },
 { key: 'marking', x: 41, y: 66, title: 'Маркировка на корпусе', desc: 'Диаметр, посадка, толщина пропила и число зубьев выгравированы на диске и совпадают с артикулом.' },
 { key: 'teeth', x: 79, y: 12, title: 'Z · число зубьев', desc: '96 зубьев у основной пилы 300 мм дают чистую верхнюю кромку на ЛДСП, МДФ и фанере.' },
 { key: 'tips', x: 4.5, y: 33.5, title: 'Напайки зубьев', desc: 'Усиленный твердый сплав в сериях STRONG / PRO или синтетический алмаз PCD в DIAMOND / ANTISCOL.' },
 { key: 'kerf', x: 80, y: 87, title: 'B · ширина пропила 3,2 мм', desc: 'Ключевой параметр для подбора подрезной: пропил подрезного диска должен перекрывать эти 3,2 мм.' }
];

const anatomySection = document.querySelector('.saw-anatomy');
if (anatomySection) {
 const pinBtns = [...anatomySection.querySelectorAll('.saw-anatomy-pin-btn')];
 const focusBtns = [...anatomySection.querySelectorAll('[data-anatomy-focus]')];
 const diskEl = anatomySection.querySelector('.saw-anatomy-disk');
 const stageEl = anatomySection.querySelector('.saw-anatomy-stage');
 const inspEl = document.getElementById('anatomyInspector');
 const leaderLine = document.getElementById('anatomyLeaderLine');
 const leaderDot = document.getElementById('anatomyLeaderDot');
 const counterEl = document.getElementById('anatomyCounter');
 const titleEl = document.getElementById('anatomyInspTitle');
 const descEl = document.getElementById('anatomyInspDesc');
 const prevBtn = document.getElementById('anatomyPrev');
 const nextBtn = document.getElementById('anatomyNext');
 const scoringBox = anatomySection.querySelector('[data-anatomy-scoring]');
 const materialsBox = anatomySection.querySelector('[data-anatomy-materials]');
 let activeIdx = 0;

 function triggerPulse(el) {
  if (!el || reducedMotion.matches) return;
  el.classList.remove('is-pulsing');
  void el.offsetWidth;
  el.classList.add('is-pulsing');
 }

 function drawLeader(item) {
  if (!leaderLine) return;
  let endX = 100;
  let targetY = 26;
  if (stageEl && inspEl && window.innerWidth >= 1100) {
   const sr = stageEl.getBoundingClientRect();
   const ir = inspEl.getBoundingClientRect();
   if (sr.width > 0 && sr.height > 0) {
    endX = Number((((ir.left - sr.left) / sr.width) * 100).toFixed(1));
    targetY = Number(((((ir.top + 38) - sr.top) / sr.height) * 100).toFixed(1));
    targetY = Math.max(8, Math.min(92, targetY));
   }
  }
  const elbowX = Math.min(endX - 4, Math.max(item.x + 14, 92));
  leaderLine.setAttribute('d', `M ${item.x} ${item.y} L ${elbowX} ${item.y} L ${endX} ${targetY}`);
  const len = leaderLine.getTotalLength?.() || 120;
  leaderLine.style.transition = 'none';
  leaderLine.style.strokeDasharray = `${len}`;
  leaderLine.style.strokeDashoffset = `${len}`;
  leaderLine.getBoundingClientRect();
  leaderLine.style.transition = '';
  leaderLine.style.strokeDashoffset = '0';
 }

 function setAnatomyIndex(idx, { pulse = false, scrollIntoView = false } = {}) {
  activeIdx = (idx + ANATOMY_ITEMS.length) % ANATOMY_ITEMS.length;
  const item = ANATOMY_ITEMS[activeIdx];
  pinBtns.forEach((btn, i) => {
   const active = i === activeIdx;
   btn.classList.toggle('is-active', active);
   btn.setAttribute('aria-pressed', String(active));
   if (active && pulse) triggerPulse(btn);
   else btn.classList.remove('is-pulsing');
  });
  focusBtns.forEach(btn => {
   btn.classList.toggle('is-active', btn.dataset.anatomyFocus === item.key);
  });
  stageEl?.classList.toggle('is-kerf-active', item.key === 'kerf');
  if (counterEl) counterEl.textContent = `0${activeIdx + 1} / 06`;
  if (titleEl) titleEl.textContent = item.title;
  if (descEl) descEl.textContent = item.desc;
  if (leaderDot) {
   leaderDot.setAttribute('cx', String(item.x));
   leaderDot.setAttribute('cy', String(item.y));
  }
  drawLeader(item);
  if (pulse) triggerPulse(inspEl);
  scoringBox?.classList.toggle('is-highlighted', item.key === 'kerf');
  materialsBox?.classList.toggle('is-highlighted', item.key === 'tips');

  if (scrollIntoView && diskEl) {
   const dr = diskEl.getBoundingClientRect();
   const needsScroll = dr.top < 90 || dr.bottom > window.innerHeight - 16 || window.innerWidth < 1100;
   if (needsScroll) {
    diskEl.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'center' });
    setTimeout(() => drawLeader(item), 350);
   }
  }
 }

 pinBtns.forEach(btn => {
  btn.addEventListener('click', () => setAnatomyIndex(Number(btn.dataset.anatomyIdx || 0)));
 });
 prevBtn?.addEventListener('click', () => setAnatomyIndex(activeIdx - 1));
 nextBtn?.addEventListener('click', () => setAnatomyIndex(activeIdx + 1));
 focusBtns.forEach(btn => {
  btn.addEventListener('click', () => {
   const idx = ANATOMY_ITEMS.findIndex(item => item.key === btn.dataset.anatomyFocus);
   if (idx !== -1) setAnatomyIndex(idx, { pulse: true, scrollIntoView: true });
  });
 });
 window.addEventListener('resize', () => setAnatomyIndex(activeIdx, { pulse: false }));
 setAnatomyIndex(0);
}

// 4-step Series Selector (#show)
const SERIES_DATA = {
 STRONG: {
  name: 'STRONG',
  material: 'Твердый сплав · хром',
  desc: 'Стартовая серия для умеренного раскроя ЛДСП, МДФ и фанеры. Хромированный корпус меньше греется и не собирает смолу.',
  use: 'Умеренный раскрой, форматный станок',
  scoring: 'Да, 120×20 мм (Z 24 / 12+12)',
  price: '6 140 ₽ / 8 780 ₽'
 },
 PRO: {
  name: 'PRO',
  material: 'Твердый сплав · серия',
  desc: 'Рабочая серия для ежедневного раскроя на форматных станках и UNIT. Для UNIT доступен готовый комплект за 5 800 ₽.',
  use: 'Серийный раскрой на ФРС и UNIT',
  scoring: 'Да, или комплект UNIT (5 800 ₽)',
  price: '6 680 ₽ / 10 540 ₽'
 },
 ANTISCOL: {
  name: 'ANTISCOL',
  material: 'Алмаз PCD · 72 зуба',
  desc: 'Специальный зуб-фреза с подрезающим профилем и S-пазами: дает чистую нижнюю кромку на станках без подрезного узла.',
  use: 'Станки без подрезного узла',
  scoring: 'Не требуется (один проход)',
  price: '24 760 ₽ (без пары)'
 },
 DIAMOND: {
  name: 'DIAMOND',
  material: 'Алмаз PCD · 96 зубьев',
  desc: 'Высокий ресурс между переточками при поточном многосменном раскрое абразивных плит МДФ, ХДФ, ЛДСП и фанеры.',
  use: 'Поточный многосменный раскрой',
  scoring: 'Да, алмазная 120×20 мм',
  price: '25 350 ₽ / 30 820 ₽'
 }
};

const seriesPanel = document.getElementById('seriesSelectorPanel');
if (seriesPanel) {
 const seriesTabs = [...document.querySelectorAll('[data-series-tab]')];
 const selName = document.getElementById('selSeriesName');
 const selMat = document.getElementById('selSeriesMaterial');
 const selDesc = document.getElementById('selSeriesDesc');
 const selUse = document.getElementById('selSeriesUse');
 const selScoring = document.getElementById('selSeriesScoring');
 const selPrice = document.getElementById('selSeriesPrice');
 const selBtn = document.getElementById('selSeriesPickBtn');

 function selectSeriesTab(key) {
  const item = SERIES_DATA[key];
  if (!item) return;
  seriesTabs.forEach(tab => {
   const active = tab.dataset.seriesTab === key;
   tab.classList.toggle('is-active', active);
   tab.setAttribute('aria-selected', String(active));
  });
  if (selName) selName.textContent = item.name;
  if (selMat) selMat.textContent = item.material;
  if (selDesc) selDesc.textContent = item.desc;
  if (selUse) selUse.textContent = item.use;
  if (selScoring) selScoring.textContent = item.scoring;
  if (selPrice) selPrice.textContent = item.price;
  if (selBtn) {
   selBtn.dataset.pickSeries = item.name;
   selBtn.textContent = `Подобрать ${item.name === 'ANTISCOL' ? 'пилу' : 'пару'} ${item.name}`;
  }
 }

 seriesTabs.forEach(tab => tab.addEventListener('click', () => selectSeriesTab(tab.dataset.seriesTab)));
 selBtn?.addEventListener('click', () => window.KromPromo?.selectSeries?.(selBtn.dataset.pickSeries));
 selectSeriesTab('STRONG');
}

// Before / After Macro Slider (#proof)
const compareStage = document.getElementById('sawCompareStage');
const compareRange = document.getElementById('compareRange');
if (compareStage && compareRange) {
 const beforeImg = document.getElementById('compareBeforeImg');
 const afterImg = document.getElementById('compareAfterImg');
 const beforeLabel = document.getElementById('compareBeforeLabel');
 const afterLabel = document.getElementById('compareAfterLabel');
 const modeBtns = [...document.querySelectorAll('[data-proof-mode]')];

 const PROOF_MODES = {
  edge: {
   beforeSrc: 'assets/saws/cut-chipped.png',
   beforeAlt: 'Сколы ламината при распиле без подрезной пилы',
   afterSrc: 'assets/saws/cut-clean.png',
   afterAlt: 'Чистая нижняя кромка ЛДСП 16 мм после пары пил КРОМ',
   beforeText: 'Без подрезки · сколы ламината',
   afterText: 'Пара КРОМ · чистый рез'
  },
  teeth: {
   beforeSrc: 'assets/saws/teeth-diamond-macro.jpg',
   beforeAlt: 'Макросъемка алмазных зубьев DIAMOND PCD',
   afterSrc: 'assets/saws/teeth-antiscol-macro.jpg',
   afterAlt: 'Макросъемка зубьев-фрез ANTISCOL и S-пазов',
   beforeText: 'DIAMOND Z 96 · алмаз PCD',
   afterText: 'ANTISCOL Z 72 · зуб-фреза'
  }
 };

 const setSplit = pct => {
  const val = Math.max(5, Math.min(95, Number(pct) || 50));
  compareStage.style.setProperty('--split', val + '%');
  compareRange.value = String(Math.round(val));
 };

 compareRange.addEventListener('input', () => setSplit(compareRange.value));

 let dragging = false;
 const updateByPointer = clientX => {
  const rect = compareStage.getBoundingClientRect();
  if (!rect.width) return;
  setSplit(((clientX - rect.left) / rect.width) * 100);
 };
 compareStage.addEventListener('pointerdown', e => {
  if (e.target === compareRange) return;
  dragging = true;
  updateByPointer(e.clientX);
 });
 window.addEventListener('pointermove', e => {
  if (dragging) updateByPointer(e.clientX);
 });
 window.addEventListener('pointerup', () => { dragging = false; });

 modeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
   const m = PROOF_MODES[btn.dataset.proofMode];
   if (!m) return;
   modeBtns.forEach(b => {
    const active = b === btn;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', String(active));
   });
   beforeImg.src = m.beforeSrc;
   beforeImg.alt = m.beforeAlt;
   afterImg.src = m.afterSrc;
   afterImg.alt = m.afterAlt;
   beforeLabel.textContent = m.beforeText;
   afterLabel.textContent = m.afterText;
   setSplit(50);
  });
 });
}
