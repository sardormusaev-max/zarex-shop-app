/* Демо-режим: магазин работает без сервера на примерах товаров.
 * Включается, когда в config.js пустой apiUrl, или по адресу ...?demo
 * Нужен, чтобы показать заказчику интерфейс до запуска. Данные живут до перезагрузки страницы. */
(() => {
'use strict';
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Math.random().toString(16).slice(2) + Date.now());

// ---------- картинки-заглушки (SVG) ----------
const SHAPES = {
  set: 'M150 70l50 20 50-20 46 34-22 36-24-12v70H128v-70l-24 12-22-36z M128 182h144l14 140h-58l-28-90-28 90h-58z',
  top: 'M150 80c14 30 86 30 100 0l26 34-12 60 12 104H124l12-104-12-60z',
  tee: 'M150 70l50 22 50-22 60 46-34 40-26-14v150H150V142l-26 14-34-40z',
  hoodie: 'M160 66a40 40 0 0080 0l64 46-26 50-26-14v150H148V148l-26 14-26-50z',
  pants: 'M140 70h120l14 250h-56l-18-170-18 170h-56z',
  shorts: 'M126 110h148l14 120h-64l-24-50-24 50h-64z',
};
function svg(bg, fg, shape, label, model) {
  const body = model
    ? `<circle cx="200" cy="74" r="28" fill="${fg}" opacity=".55"/><path d="${SHAPES[shape]}" transform="translate(0 40) scale(1 .92)" fill="${fg}"/>`
    : `<path d="${SHAPES[shape]}" fill="${fg}"/>`;
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="${bg}"/>${body}<text x="200" y="470" font-family="Arial" font-size="20" font-weight="700" text-anchor="middle" fill="${fg}" opacity=".7">${label}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
}
function detailSvg(bg, fg, kind, label) {
  const pat = {
    seam: '<g stroke-width="5" stroke-dasharray="14 10"><path d="M40 200h320M40 260h320"/></g><path d="M40 230h320" stroke-width="2"/>',
    fabric: Array.from({ length: 12 }, (_, i) => `<path d="M${30 + i * 30} 60v340" stroke-width="3"/>`).join('') + Array.from({ length: 12 }, (_, i) => `<path d="M30 ${70 + i * 28}h340" stroke-width="2" opacity=".6"/>`).join(''),
    cuff: Array.from({ length: 10 }, (_, i) => `<path d="M${70 + i * 28} 120v220" stroke-width="7"/>`).join(''),
    logo: '<path d="M130 170h140L130 330h140" stroke-width="16"/><path d="M110 250h180" stroke-width="6"/>',
  }[kind];
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="${bg}"/><g stroke="${fg}" fill="none" stroke-linecap="round">${pat}</g><text x="200" y="470" font-family="Arial" font-size="20" font-weight="700" text-anchor="middle" fill="${fg}" opacity=".7">${label}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
}
const img = (url, kind, sort, extra = {}) => ({ id: uid(), kind, sort, url, thumb: url, title: '', description: '', pin_x: null, pin_y: null, ...extra });

function photos(shape, bg, fg, withDetails) {
  const list = [
    img(svg(bg, fg, shape, 'Спереди'), 'front', 0),
    img(svg(shadeBg(bg), fg, shape, 'Сзади'), 'back', 1),
    img(svg('#CFCFD4', fg, shape, 'На модели', true), 'model', 2),
  ];
  if (withDetails) {
    list.push(
      img(detailSvg('#E9E9EC', fg, 'seam', 'Шов'), 'detail', 3, { title: 'Двойной шов', description: 'Плоский шов не натирает на тренировке и держит форму после стирок.', pin_x: 38, pin_y: 34 }),
      img(detailSvg('#E9E9EC', fg, 'fabric', 'Ткань'), 'detail', 4, { title: 'Ткань', description: 'Плотный футер, мягкий на ощупь, не просвечивает.', pin_x: 56, pin_y: 52 }),
      img(detailSvg('#E9E9EC', fg, 'cuff', 'Манжета'), 'detail', 5, { title: 'Манжеты', description: 'Плотная резинка на манжетах и поясе, не растягивается.', pin_x: 24, pin_y: 66 }),
      img(detailSvg('#E9E9EC', fg, 'logo', 'Логотип'), 'detail', 6, { title: 'Логотип', description: 'Фирменный знак ZAREX — вышивка.', pin_x: 62, pin_y: 30 }),
    );
  }
  return list;
}
function shadeBg(c) { return c === '#E4E4E7' ? '#DADADE' : c === '#2B2E35' ? '#33363E' : '#E0E0E4'; }
const V = (size, color, stock) => ({ id: uid(), size, color, stock, sku: null, active: true, sort: 0 });

// ---------- категории и сетки (как в seed.sql) ----------
const CH_ADULT = { id: uid(), name: 'Взрослые — верх и костюмы', columns: ['Размер', 'RU', 'Грудь, см', 'Талия, см', 'Бёдра, см'],
  rows: [['XS', '42', '82–86', '62–66', '88–92'], ['S', '44', '86–90', '66–70', '92–96'], ['M', '46', '90–94', '70–74', '96–100'], ['L', '48', '94–98', '74–78', '100–104'], ['XL', '50', '98–102', '78–82', '104–108']], note: 'Шаблон. Замените на мерки своих изделий в админке.' };
const CH_KIDS = { id: uid(), name: 'Дети 5–10 лет', columns: ['Возраст', 'Рост, см', 'Грудь, см', 'Талия, см'],
  rows: [['5–6 лет', '110–116', '56–60', '52–55'], ['7–8 лет', '122–128', '60–64', '55–58'], ['9–10 лет', '134–140', '64–68', '58–62']], note: 'Если ребёнок между размерами — берите больший.' };
const C = (name, name_uz, sections, icon, chart, sort) => ({ id: uid(), name, name_uz, sections, icon, size_chart_id: chart.id, sort, active: true });
const cats = [
  C('Двойки', 'Kostyumlar', ['women', 'men'], 'set', CH_ADULT, 10),
  C('Топы', 'Toplar', ['women'], 'top', CH_ADULT, 20),
  C('Футболки и майки', 'Futbolkalar', ['women', 'men'], 'tee', CH_ADULT, 30),
  C('Худи и свитшоты', 'Xudi va svitshotlar', ['women', 'men'], 'hoodie', CH_ADULT, 40),
  C('Брюки и джоггеры', 'Shimlar', ['women', 'men'], 'pants', CH_ADULT, 50),
  C('Шорты', 'Shortiklar', ['women', 'men'], 'shorts', CH_ADULT, 70),
  C('Спорт', 'Sport', ['kids'], 'set', CH_KIDS, 110),
  C('Повседневное', 'Kundalik', ['kids'], 'tee', CH_KIDS, 120),
];
const cat = (name, sec) => cats.find((c) => c.name === name && c.sections.includes(sec)).id;

const P = (o) => ({ id: uid(), description: '', old_price: null, composition: '', density: '', care: '', tags: [], is_new: false, active: true, size_chart_id: null, sort: 0, ...o });
const products = [
  P({ section: 'women', category_id: cat('Двойки', 'women'), name: 'Двойка oversize, чёрная', price: 450000, is_new: true, tags: ['daily', 'gym'],
      description: 'Свободный крой, худи на молнии и брюки с манжетами. Подходит для зала и на каждый день.', composition: '80% хлопок, 20% полиэстер', density: '320 г/м²', care: 'Стирка 30°, без отбеливателя',
      variants: [V('S', 'чёрный', 3), V('M', 'чёрный', 2), V('L', 'чёрный', 1), V('XL', 'чёрный', 0)], images: photos('set', '#E4E4E7', '#2B2E35', true) }),
  P({ section: 'women', category_id: cat('Двойки', 'women'), name: 'Двойка zip, светло-серая', price: 420000, old_price: 480000, tags: ['daily'],
      description: 'Мягкий футер, прямые брюки. Спокойный светлый оттенок.', composition: '70% хлопок, 30% полиэстер', density: '300 г/м²',
      variants: [V('S', 'светло-серый', 2), V('M', 'светло-серый', 4), V('L', 'светло-серый', 2)], images: photos('set', '#ECECEE', '#8A8D95', true) }),
  P({ section: 'women', category_id: cat('Топы', 'women'), name: 'Топ спортивный Core', price: 189000, tags: ['gym', 'run'],
      description: 'Поддержка средней степени, широкая резинка, быстро сохнет.', composition: '78% нейлон, 22% эластан',
      variants: [V('S', 'чёрный', 4), V('M', 'чёрный', 3), V('S', 'графит', 2), V('M', 'графит', 0)], images: photos('top', '#E4E4E7', '#2B2E35', false) }),
  P({ section: 'women', category_id: cat('Брюки и джоггеры', 'women'), name: 'Джоггеры с манжетами', price: 279000, tags: ['daily', 'gym'],
      variants: [V('S', 'чёрный', 2), V('M', 'чёрный', 2), V('L', 'чёрный', 1)], images: photos('pants', '#E8E8EB', '#2B2E35', false) }),
  P({ section: 'men', category_id: cat('Худи и свитшоты', 'men'), name: 'Худи oversize, графит', price: 389000, is_new: true, tags: ['daily'],
      variants: [V('M', 'графит', 2), V('L', 'графит', 3), V('XL', 'графит', 1)], images: photos('hoodie', '#E4E4E7', '#3A3E47', true) }),
  P({ section: 'men', category_id: cat('Футболки и майки', 'men'), name: 'Футболка базовая, белая', price: 149000, tags: ['gym', 'daily'],
      variants: [V('M', 'белый', 5), V('L', 'белый', 5), V('XL', 'белый', 2)], images: photos('tee', '#E9E9EC', '#8A8D95', false) }),
  P({ section: 'men', category_id: cat('Шорты', 'men'), name: 'Шорты для зала', price: 169000, tags: ['gym', 'run'],
      variants: [V('M', 'чёрный', 0), V('L', 'чёрный', 0)], images: photos('shorts', '#E4E4E7', '#2B2E35', false) }),
  P({ section: 'kids', category_id: cat('Спорт', 'kids'), name: 'Спортивный костюм детский', price: 259000, is_new: true,
      variants: [V('5–6 лет', 'чёрный', 2), V('7–8 лет', 'чёрный', 3), V('9–10 лет', 'чёрный', 1)], images: photos('set', '#E4E4E7', '#2B2E35', false) }),
  P({ section: 'kids', category_id: cat('Повседневное', 'kids'), name: 'Футболка детская', price: 99000,
      variants: [V('5–6 лет', 'белый', 4), V('7–8 лет', 'белый', 0), V('9–10 лет', 'белый', 2)], images: photos('tee', '#ECECEE', '#8A8D95', false) }),
];
products.forEach((p, i) => { p.sort = i; p.variants.forEach((v, j) => { v.sort = j; }); });

const settings = {
  shop: { name: 'ZAREX', tagline: 'Activewear · Бухара', instagram: 'zarex.sports', support_username: '' },
  payment: { card_number: '8600 0000 0000 0000', card_holder: 'ДЕМО — не переводите', note: 'Переведите сумму заказа на карту и прикрепите скрин чека.' },
  delivery: { bukhara_price: 0, bukhara_note: 'Курьер привезёт заказ по Бухаре. Время согласуем по телефону.', region_note: 'Отправим через BTS. Доставку оплачиваете при получении в пункте BTS.' },
  notify: { chat_id: null },
};
const staff = [{ tg_id: 1, name: 'Демо-владелец', role: 'owner', active: true }];
const charts = [CH_ADULT, CH_KIDS];
const orders = [];
let orderNo = 1000;
const me = { tg_id: 1, first_name: 'Гость', role: 'owner' };
const clone = (x) => JSON.parse(JSON.stringify(x));
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));
const fail = (code) => { throw new Error(code); };

function orderJson(o) { return clone(o); }
function event(o, status, note) { o.events.push({ id: o.events.length + 1, status, actor_tg_id: 1, note, created_at: new Date().toISOString() }); }

const actions = {
  bootstrap: () => ({ me, shop: settings.shop, payment: settings.payment, delivery: settings.delivery, categories: cats.filter((c) => c.active).sort((a, b) => a.sort - b.sort), size_charts: charts, products: products.filter((p) => p.active) }),
  my_orders: () => ({ orders: orders.slice().reverse() }),
  create_order: (b) => {
    const d = b.delivery || {};
    if ((d.name || '').trim().length < 2) fail('NAME_REQUIRED');
    if ((d.phone || '').replace(/\D/g, '').length < 9) fail('PHONE_REQUIRED');
    if ((d.address || '').trim().length < 3) fail('ADDRESS_REQUIRED');
    if (d.delivery_type === 'region' && (d.city || '').trim().length < 2) fail('CITY_REQUIRED');
    const lines = [];
    for (const it of b.items || []) {
      let found = null;
      for (const p of products) { const v = p.variants.find((x) => x.id === it.variant_id); if (v) found = { p, v }; }
      if (!found || !found.p.active) fail('ITEM_UNAVAILABLE');
      if (found.v.stock < it.qty) fail('OUT_OF_STOCK');
      lines.push({ ...found, qty: it.qty });
    }
    if (!lines.length) fail('CART_EMPTY');
    lines.forEach((l) => { l.v.stock -= l.qty; });
    const items_total = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
    const delivery_price = d.delivery_type === 'bukhara' ? Number(settings.delivery.bukhara_price || 0) : 0;
    const o = {
      id: uid(), number: ++orderNo, status: 'new', name: d.name, phone: d.phone, delivery_type: d.delivery_type,
      city: d.delivery_type === 'bukhara' ? 'Бухара' : d.city, address: d.address, comment: d.comment || '',
      items_total, delivery_price, total: items_total + delivery_price, created_at: new Date().toISOString(),
      customer: { tg_id: 1, username: 'demo_user', first_name: 'Гость' }, receipt_url: null, receipt_at: null, events: [],
      items: lines.map((l) => { const c = l.p.images.find((i) => i.kind === 'front') || l.p.images[0]; return { name: l.p.name, size: l.v.size, color: l.v.color, price: l.p.price, qty: l.qty, image: c ? c.thumb : null, variant_id: l.v.id }; }),
    };
    event(o, 'new', 'Заказ создан покупателем');
    orders.push(o);
    return { order: orderJson(o) };
  },
  upload_receipt: (b) => {
    const o = orders.find((x) => x.id === b.order_id) || fail('ORDER_NOT_FOUND');
    if (!['new', 'receipt_sent'].includes(o.status)) fail('RECEIPT_NOT_ALLOWED');
    o.receipt_url = 'data:image/jpeg;base64,' + b.image; o.receipt_at = new Date().toISOString(); o.status = 'receipt_sent';
    event(o, 'receipt_sent', 'Покупатель прикрепил чек');
    return { order: { id: o.id, number: o.number, status: o.status } };
  },
  admin_orders: (b) => {
    const counts = {}; orders.forEach((o) => { counts[o.status] = (counts[o.status] || 0) + 1; });
    return { orders: orders.filter((o) => !b.status || b.status === 'all' || o.status === b.status).slice().reverse().map(orderJson), counts };
  },
  admin_order: (b) => ({ order: orderJson(orders.find((x) => x.id === b.id) || fail('ORDER_NOT_FOUND')) }),
  admin_set_status: (b) => {
    const o = orders.find((x) => x.id === b.id) || fail('ORDER_NOT_FOUND');
    const allowed = { new: ['receipt_sent', 'paid', 'cancelled'], receipt_sent: ['paid', 'new', 'cancelled'], paid: ['shipped', 'cancelled'], shipped: ['delivered'] }[o.status] || [];
    if (o.status !== b.status && !allowed.includes(b.status)) fail('BAD_TRANSITION');
    if (b.status === 'cancelled') o.items.forEach((i) => { for (const p of products) { const v = p.variants.find((x) => x.id === i.variant_id); if (v) v.stock += i.qty; } });
    o.status = b.status; event(o, b.status, 'Админка');
    return { order: orderJson(o) };
  },
  admin_products: () => ({ products: clone(products).map((p, i) => ({ ...p, fav_count: [5, 3, 0, 1][i % 4] })) }),
  fav_set: () => ({ ok: true }),
  save_profile: () => ({ ok: true }),
  admin_save_product: (b) => {
    const src = b.product;
    let p = products.find((x) => x.id === src.id);
    if (!p) { p = P({ images: [], variants: [] }); products.unshift(p); }
    Object.assign(p, { ...src, id: p.id, price: Number(src.price), old_price: src.old_price ? Number(src.old_price) : null });
    const seen = new Set();
    p.variants = (b.variants || []).filter((v) => v.size).map((v, i) => {
      const k = (v.size + '|' + v.color).toLowerCase(); if (seen.has(k)) fail('DUPLICATE_VARIANT'); seen.add(k);
      return { id: v.id || uid(), size: v.size, color: v.color || '', stock: Number(v.stock) || 0, sku: v.sku || null, active: v.active !== false, sort: i };
    });
    return { product: clone(p) };
  },
  admin_delete_product: (b) => { const i = products.findIndex((x) => x.id === b.id); if (i >= 0) products.splice(i, 1); return { ok: true }; },
  admin_upload_image: (b) => {
    const p = products.find((x) => x.id === b.product_id) || fail('NOT_FOUND');
    const url = `data:${b.mime};base64,${b.full}`; const thumb = b.thumb ? `data:${b.mime};base64,${b.thumb}` : url;
    const im = { id: uid(), kind: b.kind || 'other', sort: p.images.length, url, thumb, title: '', description: '', pin_x: null, pin_y: null };
    p.images.push(im); return { image: clone(im) };
  },
  admin_update_images: (b) => {
    for (const u of b.images || []) for (const p of products) { const im = p.images.find((x) => x.id === u.id); if (im) Object.assign(im, u); }
    return { ok: true };
  },
  admin_delete_image: (b) => { for (const p of products) p.images = p.images.filter((x) => x.id !== b.id); return { ok: true }; },
  admin_settings: () => ({ settings: clone(settings), staff: clone(staff), categories: clone(cats).sort((a, b) => a.sort - b.sort), size_charts: clone(charts) }),
  admin_save_settings: (b) => { settings[b.key] = { ...b.value }; return { ok: true }; },
  admin_original_url: () => ({ path: null, url: null }),
  admin_save_staff: (b) => { const s = staff.find((x) => x.tg_id === b.tg_id); if (s) Object.assign(s, b); else staff.push({ ...b }); return { ok: true }; },
  admin_save_category: (b) => { const c = b.category; const ex = cats.find((x) => x.id === c.id); if (ex) Object.assign(ex, c); else cats.push({ ...c, id: uid() }); return { ok: true }; },
  admin_save_size_chart: (b) => { const c = b.chart; const ex = charts.find((x) => x.id === c.id); if (ex) Object.assign(ex, c); else charts.push({ ...c, id: uid() }); return { ok: true }; },
};

window.ZAREX_DEMO = async (action, body) => {
  await delay(action === 'bootstrap' ? 300 : 200);
  const fn = actions[action];
  if (!fn) throw new Error('UNKNOWN_ACTION');
  return clone(fn(body || {}));
};
})();
