/* ZAREX SHOP — Telegram Mini App: витрина + админка.
 * Без сборки и зависимостей. Данные — через функцию shop-api (подпись Telegram).
 * Если в config.js не указан apiUrl или в адресе есть ?demo — работает демо-режим на примерах. */
(() => {
'use strict';

const CFG = window.ZAREX_CONFIG || {};
const TG = window.Telegram && window.Telegram.WebApp;
const QS = new URLSearchParams(location.search);
const DEMO = !CFG.apiUrl || QS.has('demo');
const $app = document.getElementById('app');
const $bottom = document.getElementById('bottom');
const $layer = document.getElementById('layer');
const $file = document.getElementById('file');

// ---------------------------------------------------------------- тексты
const T = {
  ru: {
    women: 'Женщинам', men: 'Мужчинам', kids: 'Детям', all: 'Все', cart: 'Корзина', sum: 'сум',
    tag_gym: 'Для зала', tag_run: 'Для бега', tag_daily: 'На каждый день',
    items_n: (n) => `${n} ${plural(n, 'товар', 'товара', 'товаров')}`, see: 'Смотреть →',
    kids_age_q: 'Сколько лет ребёнку?', kids_age_hint: 'Покажем только подходящие размеры',
    empty_cat: 'Здесь пока пусто. Загляните позже или выберите другой раздел.',
    sold_out: 'Нет в наличии', new_badge: 'NEW', photos: 'фото',
    front: 'Спереди', back: 'Сзади', model: 'На модели', detail: 'Детали', other: 'Фото',
    details_title: 'Детали вблизи', details_hint: 'нажмите на точку на фото',
    size: 'Размер', age: 'Возраст', color: 'Цвет', size_chart: 'Размерная сетка',
    composition: 'Состав', density: 'Плотность', care: 'Уход',
    choose_size: 'Выберите размер', add_to_cart: 'В корзину', added: 'Добавлено в корзину', go_cart: 'Перейти в корзину',
    cart_empty: 'Корзина пуста', to_catalog: 'В каталог', checkout: 'Оформить заказ',
    goods: 'Товары', delivery: 'Доставка', next_step: 'на следующем шаге', total: 'Итого', to_pay: 'К оплате',
    deliv_hint: 'По Бухаре доставит курьер. В другие области отправим через BTS, доставку оплатите при получении.',
    unavailable: 'Нет в наличии — удалите из корзины', only_left: (n) => `Осталось ${n} шт.`, soon_t: 'Скоро открытие', soon_d: 'Мы наполняем каталог ZAREX. Совсем скоро здесь появятся новые коллекции — загляните чуть позже.', soon_ig: 'Пока — в Instagram', fav: 'Избранное', profile: 'Профиль', my_data: 'Мои данные', my_data_hint: 'Подставятся при следующем заказе', save: 'Сохранить', saved: 'Сохранено', language: 'Язык', share_phone: 'Поделиться номером из Telegram', phone_shared: 'Номер добавлен', fav_hint: 'Товары, на которых вы нажали ♡', orders_hint: 'Статусы, чеки и история', all_sections: 'Все разделы', fav_empty: 'В избранном пока пусто. Нажмите ♡ на товаре, чтобы сохранить его.', fav_add: 'Добавлено в избранное', fav_del: 'Убрано из избранного', sort_default: 'Сначала популярные', sort_new: 'Сначала новинки', sort_cheap: 'Сначала дешевле', sort_exp: 'Сначала дороже',
    contacts: 'Контакты', name: 'Имя', phone: 'Телефон',
    bukhara: 'Бухара', bukhara_d: 'курьер до двери', region: 'Другой регион', region_d: 'BTS, оплата при получении',
    address_bukhara: 'Адрес в Бухаре', city: 'Город / район', bts_point: 'Пункт BTS или адрес', comment: 'Комментарий (необязательно)',
    free: 'бесплатно', bts_pay: 'оплата в BTS',
    pay_title: 'Оплата переводом на карту', pay_soon: 'Payme, Click — скоро', copy: 'Копировать', copied: 'Номер карты скопирован',
    attach_receipt: 'Прикрепить скрин чека', receipt_later: 'Чек можно прикрепить сейчас или позже в «Моих заказах».',
    receipt_attached: 'Чек прикреплён', change: 'изменить',
    confirm_order: 'Подтвердить заказ', sending: 'Отправляем…',
    card_missing: 'Номер карты пока не указан — менеджер свяжется с вами после заказа.',
    my_orders: 'Мои заказы', order_n: 'Заказ №', thanks: 'Спасибо! Заказ принят',
    thanks_d: 'Мы напишем в Telegram, когда проверим оплату.', no_orders: 'Заказов пока нет',
    st_new: 'Ждём оплату', st_receipt_sent: 'Чек на проверке', st_paid: 'Оплачен, собираем',
    st_shipped: 'Отправлен', st_delivered: 'Доставлен', st_cancelled: 'Отменён',
    step_new: 'Заказ создан', step_paid: 'Оплата проверена', step_shipped: 'Отправлен', step_delivered: 'Доставлен',
    receipt_sent_ok: 'Чек отправлен на проверку', upload_receipt: 'Прикрепить чек', reupload: 'Прикрепить другой чек',
    open_in_tg: 'Откройте магазин через Telegram-бота', demo: 'Демо-режим: заказы не настоящие, данные не сохраняются.',
    err: 'Что-то пошло не так. Попробуйте ещё раз.', retry: 'Повторить', loading: 'Загрузка…',
    pcs: 'шт.', remove: 'Удалить', admin: 'Админка',
  },
  uz: {
    women: 'Ayollarga', men: 'Erkaklarga', kids: 'Bolalarga', all: 'Hammasi', cart: 'Savat', sum: 'so‘m',
    tag_gym: 'Zal uchun', tag_run: 'Yugurish uchun', tag_daily: 'Har kunga',
    items_n: (n) => `${n} ta mahsulot`, see: 'Ko‘rish →',
    kids_age_q: 'Farzandingiz necha yoshda?', kids_age_hint: 'Faqat mos o‘lchamlarni ko‘rsatamiz',
    empty_cat: 'Hozircha bo‘sh. Keyinroq kiring yoki boshqa bo‘limni tanlang.',
    sold_out: 'Sotuvda yo‘q', new_badge: 'YANGI', photos: 'rasm',
    front: 'Old tomoni', back: 'Orqa tomoni', model: 'Modelda', detail: 'Tafsilotlar', other: 'Rasm',
    details_title: 'Yaqindan tafsilotlar', details_hint: 'rasmdagi nuqtani bosing',
    size: 'O‘lcham', age: 'Yosh', color: 'Rang', size_chart: 'O‘lchamlar jadvali',
    composition: 'Tarkibi', density: 'Zichligi', care: 'Parvarish',
    choose_size: 'O‘lchamni tanlang', add_to_cart: 'Savatga', added: 'Savatga qo‘shildi', go_cart: 'Savatga o‘tish',
    cart_empty: 'Savat bo‘sh', to_catalog: 'Katalogga', checkout: 'Buyurtma berish',
    goods: 'Mahsulotlar', delivery: 'Yetkazib berish', next_step: 'keyingi bosqichda', total: 'Jami', to_pay: 'To‘lovga',
    deliv_hint: 'Buxoro bo‘ylab kuryer yetkazadi. Boshqa viloyatlarga BTS orqali yuboramiz, yetkazish haqini olishda to‘laysiz.',
    unavailable: 'Sotuvda yo‘q — savatdan o‘chiring', only_left: (n) => `${n} dona qoldi`, soon_t: 'Tez orada ochiladi', soon_d: 'ZAREX katalogini to‘ldirmoqdamiz. Tez orada yangi kolleksiyalar paydo bo‘ladi — birozdan so‘ng kiring.', soon_ig: 'Hozircha — Instagramda', fav: 'Saralangan', profile: 'Profil', my_data: 'Ma’lumotlarim', my_data_hint: 'Keyingi buyurtmada avtomatik qo‘yiladi', save: 'Saqlash', saved: 'Saqlandi', language: 'Til', share_phone: 'Telegramdagi raqamni yuborish', phone_shared: 'Raqam qo‘shildi', fav_hint: '♡ bosilgan mahsulotlar', orders_hint: 'Holatlar, cheklar va tarix', all_sections: 'Barcha bo‘limlar', fav_empty: 'Saralanganlar hozircha bo‘sh. Saqlash uchun mahsulotdagi ♡ ni bosing.', fav_add: 'Saralanganlarga qo‘shildi', fav_del: 'Saralanganlardan olindi', sort_default: 'Avval ommabop', sort_new: 'Avval yangilari', sort_cheap: 'Avval arzonlari', sort_exp: 'Avval qimmatlari',
    contacts: 'Aloqa', name: 'Ism', phone: 'Telefon',
    bukhara: 'Buxoro', bukhara_d: 'eshikkacha kuryer', region: 'Boshqa viloyat', region_d: 'BTS, olishda to‘lov',
    address_bukhara: 'Buxorodagi manzil', city: 'Shahar / tuman', bts_point: 'BTS punkti yoki manzil', comment: 'Izoh (ixtiyoriy)',
    free: 'bepul', bts_pay: 'BTS’da to‘lov',
    pay_title: 'Kartaga o‘tkazma orqali to‘lov', pay_soon: 'Payme, Click — tez orada', copy: 'Nusxalash', copied: 'Karta raqami nusxalandi',
    attach_receipt: 'Chek skrinshotini biriktirish', receipt_later: 'Chekni hozir yoki keyinroq «Buyurtmalarim»da biriktirish mumkin.',
    receipt_attached: 'Chek biriktirildi', change: 'o‘zgartirish',
    confirm_order: 'Buyurtmani tasdiqlash', sending: 'Yuborilmoqda…',
    card_missing: 'Karta raqami hali ko‘rsatilmagan — buyurtmadan so‘ng menejer siz bilan bog‘lanadi.',
    my_orders: 'Buyurtmalarim', order_n: 'Buyurtma №', thanks: 'Rahmat! Buyurtma qabul qilindi',
    thanks_d: 'To‘lovni tekshirgach, Telegram’da xabar beramiz.', no_orders: 'Hozircha buyurtmalar yo‘q',
    st_new: 'To‘lov kutilmoqda', st_receipt_sent: 'Chek tekshirilmoqda', st_paid: 'To‘langan, yig‘ilmoqda',
    st_shipped: 'Jo‘natildi', st_delivered: 'Yetkazildi', st_cancelled: 'Bekor qilindi',
    step_new: 'Buyurtma yaratildi', step_paid: 'To‘lov tasdiqlandi', step_shipped: 'Jo‘natildi', step_delivered: 'Yetkazildi',
    receipt_sent_ok: 'Chek tekshiruvga yuborildi', upload_receipt: 'Chekni biriktirish', reupload: 'Boshqa chekni biriktirish',
    open_in_tg: 'Do‘konni Telegram-bot orqali oching', demo: 'Demo rejim: buyurtmalar haqiqiy emas.',
    err: 'Xatolik yuz berdi. Qayta urinib ko‘ring.', retry: 'Qayta urinish', loading: 'Yuklanmoqda…',
    pcs: 'dona', remove: 'O‘chirish', admin: 'Admin',
  },
};
const ERR = {
  ru: {
    OUT_OF_STOCK: 'Этот размер только что закончился. Мы обновили наличие — проверьте корзину.',
    ITEM_UNAVAILABLE: 'Один из товаров больше недоступен. Проверьте корзину.',
    UNAUTHORIZED: 'Сессия устарела. Закройте и снова откройте магазин через бота.',
    NAME_REQUIRED: 'Укажите имя', PHONE_REQUIRED: 'Укажите телефон полностью', ADDRESS_REQUIRED: 'Укажите адрес',
    CITY_REQUIRED: 'Укажите город или район', SHOP_CLOSED: 'Магазин скоро откроется — заказы пока не принимаются', BAD_IMAGE: 'Не удалось открыть фото — попробуйте выбрать его ещё раз', SELF_LOCK: 'Нельзя снять права владельца с самого себя', USER_NOT_FOUND: 'Бот не знает этого человека: пусть сначала откроет @zarex_wear_bot и нажмёт «Старт»', CART_EMPTY: 'Корзина пуста', FILE_TOO_BIG: 'Файл слишком большой',
    FORBIDDEN: 'Нет доступа', OWNER_ONLY: 'Только для владельца', BAD_TRANSITION: 'Статус уже изменён — обновите заказ',
    DUPLICATE_VARIANT: 'Размер с таким цветом указан дважды', NETWORK: 'Нет связи. Проверьте интернет.',
    RECEIPT_NOT_ALLOWED: 'К этому заказу чек уже не прикрепить', BAD_QTY: 'Неверное количество',
  },
  uz: {
    OUT_OF_STOCK: 'Bu o‘lcham hozirgina tugadi. Savatni tekshiring.',
    ITEM_UNAVAILABLE: 'Mahsulotlardan biri endi mavjud emas. Savatni tekshiring.',
    UNAUTHORIZED: 'Sessiya eskirdi. Do‘konni bot orqali qayta oching.',
    NAME_REQUIRED: 'Ismni kiriting', PHONE_REQUIRED: 'Telefonni to‘liq kiriting', ADDRESS_REQUIRED: 'Manzilni kiriting',
    CITY_REQUIRED: 'Shahar yoki tumanni kiriting', SHOP_CLOSED: 'Do‘kon tez orada ochiladi — buyurtmalar hozircha qabul qilinmaydi', USER_NOT_FOUND: 'Bot bu odamni tanimaydi: avval botni ochib «Start» bossin', CART_EMPTY: 'Savat bo‘sh', FILE_TOO_BIG: 'Fayl juda katta',
    NETWORK: 'Internet aloqasi yo‘q.', RECEIPT_NOT_ALLOWED: 'Bu buyurtmaga chek biriktirib bo‘lmaydi',
  },
};

const tgLang = (TG && TG.initDataUnsafe && TG.initDataUnsafe.user && TG.initDataUnsafe.user.language_code) || navigator.language || 'ru';
const store = store_();
let LANG = store.get('lang') || (String(tgLang).startsWith('uz') ? 'uz' : 'ru');
function t(k, ...a) { const v = (T[LANG] && T[LANG][k]) ?? T.ru[k] ?? k; return typeof v === 'function' ? v(...a) : v; }
function errText(code) {
  const base = String(code || '').split(':')[0];
  return (ERR[LANG] && ERR[LANG][base]) || ERR.ru[base] || t('err');
}
function plural(n, a, b, c) { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; }

// ---------------------------------------------------------------- утилиты
function store_() {
  const mem = {};
  return {
    get(k) { try { const v = localStorage.getItem('zx_' + k); return v === null ? null : JSON.parse(v); } catch { return mem[k] ?? null; } },
    set(k, v) { try { localStorage.setItem('zx_' + k, JSON.stringify(v)); } catch { mem[k] = v; } },
  };
}
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function money(n) { return `${Number(n || 0).toLocaleString('ru-RU').replace(/ | /g, ' ')} ${t('sum')}`; }
function fmtDate(s) {
  const d = new Date(s); const p = (x) => String(x).padStart(2, '0');
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${String(d.getFullYear()).slice(2)} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function haptic(type = 'light') { try { if (type === 'ok') TG.HapticFeedback.notificationOccurred('success'); else if (type === 'err') TG.HapticFeedback.notificationOccurred('error'); else TG.HapticFeedback.impactOccurred(type); } catch {} }
let toastTimer;
function toast(msg) {
  clearTimeout(toastTimer);
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  toastTimer = setTimeout(() => el.remove(), 2600);
}
function confirmBox(text) {
  return new Promise((res) => {
    if (TG && TG.showConfirm && TG.initData) { try { TG.showConfirm(text, (ok) => res(!!ok)); return; } catch {} }
    res(window.confirm(text));
  });
}
const norm = (s) => String(s || '').trim().toLowerCase().replace(/-/g, '–').replace(/\s+/g, ' ');

const ICONS = {
  tee: '<path d="M8 4l4 2 4-2 5 4-3 3-2-1v10H8V10l-2 1-3-3z"/>',
  top: '<path d="M8 4c1 3 7 3 8 0l2 3-1 5 1 8H6l1-8-1-5z"/>',
  set: '<path d="M8 3l4 2 4-2 4 3-2 3-2-1v4H8V8L6 9 4 6z"/><path d="M8 13h8l1 8h-4l-1-5-1 5H7z"/>',
  hoodie: '<path d="M9 3a3 3 0 006 0l5 4-2 4-2-1v11H8V10l-2 1-2-4z"/><path d="M10 14h4"/>',
  pants: '<path d="M7 3h10l1 18h-4l-2-11-2 11H6z"/>',
  shorts: '<path d="M6 5h12l1 10h-5l-2-4-2 4H5z"/>',
  jacket: '<path d="M8 3l4 3 4-3 5 4-2 4-2-1v11H7V10l-2 1-2-4z"/><path d="M12 6v15"/>',
  cart: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
  box: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
  truck: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  pin: '<circle cx="12" cy="10" r="3"/><path d="M12 21s7-6.5 7-11a7 7 0 10-14 0c0 4.5 7 11 7 11z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
};
function icon(name, w = 1.8) { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.tee}</svg>`; }
function ph(iconName = 'tee') { return `<div class="ph">${icon(iconName, 1.4)}</div>`; }

// ---------------------------------------------------------------- состояние
const S = {
  data: null,           // ответ bootstrap
  section: store.get('section') || 'women',
  category: null, tag: null, kidsAge: store.get('kidsAge'),
  sort: store.get('sort') || 'default', favOnly: false,
  fav: store.get('fav') || [],              // id товаров в избранном (ещё и в облаке Telegram)
  cart: store.get('cart') || [],            // [{variant_id, product_id, qty}]
  form: Object.assign({ name: '', phone: '+998 ', delivery_type: 'bukhara', city: '', address: '', comment: '' }, store.get('form') || {}),
  receipt: null,        // {b64, url} — чек, выбранный при оформлении
  orders: null,
  prod: { id: null, color: null, size: null, slide: 0, detail: null },
  sending: false,
  admin: { tab: 'orders', status: 'all', orders: null, counts: {}, products: null, settings: null, q: '', section: 'all', edit: null },
};
const saveCart = () => store.set('cart', S.cart);

// ---------------------------------------------------------------- API
async function api(action, body = {}) {
  if (DEMO) return window.ZAREX_DEMO(action, JSON.parse(JSON.stringify(body)));
  let res;
  try {
    res = await fetch(CFG.apiUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-init-data': (TG && TG.initData) || '' },
      body: JSON.stringify({ action, ...body }),
    });
  } catch { throw new Error('NETWORK'); }
  const j = await res.json().catch(() => ({ error: 'SERVER_ERROR' }));
  if (!res.ok || j.error) throw new Error(j.error || 'SERVER_ERROR');
  return j;
}

async function loadAll() {
  S.data = await api('bootstrap');
  const me = S.data.me || {};
  // данные для заказа: если на этом телефоне пусто — берём из базы
  if (!S.form.name && me.name) S.form.name = me.name;
  if (String(S.form.phone).replace(/\D/g, '').length < 5 && me.phone) S.form.phone = me.phone;
  // избранное: объединяем телефон и базу; что есть только на телефоне — досылаем в базу
  if (Array.isArray(me.favorites)) {
    const missing = S.fav.filter((id) => !me.favorites.includes(id));
    S.fav = [...new Set([...me.favorites, ...S.fav])]; saveFav();
    if (missing.length && !DEMO) api('fav_set', { product_ids: missing, on: true }).catch(() => {});
  }
  // убираем из корзины то, чего больше нет
  S.cart = S.cart.filter((c) => findVariant(c.variant_id));
  saveCart();
}

// ---------------------------------------------------------------- данные: помощники
const isStaff = () => !!(S.data && S.data.me && S.data.me.role);
// Разделы, видимые покупателям (Настройки → Разделы магазина). Скрытые разделы не видны нигде на витрине.
const ALL_SECTIONS = ['women', 'men', 'kids'];
function sectionsOn() {
  const off = String((S.data && S.data.shop && S.data.shop.sections_off) || '').split(',').map((x) => x.trim()).filter(Boolean);
  const on = ALL_SECTIONS.filter((x) => !off.includes(x));
  return on.length ? on : ALL_SECTIONS;
}
const products = () => (S.data ? (S.data.products || []).filter((p) => sectionsOn().includes(p.section)) : []);
const findProduct = (id) => products().find((p) => p.id === id);
function findVariant(vid) {
  for (const p of products()) { const v = (p.variants || []).find((x) => x.id === vid); if (v) return { p, v }; }
  return null;
}
const stockOf = (p) => (p.variants || []).reduce((s, v) => s + (v.active !== false ? v.stock : 0), 0);
function gallery(p) {
  const imgs = (p.images || []).slice();
  const main = imgs.filter((i) => i.kind !== 'detail').sort((a, b) => a.sort - b.sort);
  const det = imgs.filter((i) => i.kind === 'detail').sort((a, b) => a.sort - b.sort);
  return { main, det, all: main.concat(det) };
}
function coverOf(p) {
  const g = gallery(p).main;
  return g.find((i) => i.kind === 'front') || g[0] || null;
}
function pinBase(p) {
  const g = gallery(p).main;
  return g.find((i) => i.kind === 'model') || g[0] || null;
}
function catName(c) { return (LANG === 'uz' && c.name_uz) || c.name; }
function catIcon(id) { const c = (S.data.categories || []).find((x) => x.id === id); return (c && c.icon) || 'tee'; }
const KIDS_AGES = ['5–6 лет', '7–8 лет', '9–10 лет'];
const AGE_H = { '5–6 лет': '110–116 см', '7–8 лет': '122–128 см', '9–10 лет': '134–140 см' };
const ageLabel = (a) => (LANG === 'uz' ? a.replace('лет', 'yosh') : a);
const sizeLabel = (s) => (/лет$/.test(s) ? ageLabel(s) : s);
// ---------- избранное: хранится на телефоне и в облаке Telegram (видно на всех устройствах покупателя)
const CS = TG && TG.CloudStorage && TG.isVersionAtLeast && TG.isVersionAtLeast('6.9') ? TG.CloudStorage : null;
function saveFav() { store.set('fav', S.fav); if (CS) try { CS.setItem('fav', JSON.stringify(S.fav.slice(-100))); } catch {} }
function loadCloudFav() {
  if (!CS) return;
  try { CS.getItem('fav', (err, v) => { if (err || !v) return; try { const a = JSON.parse(v); if (Array.isArray(a)) { S.fav = [...new Set([...a, ...S.fav])]; store.set('fav', S.fav); render(); } } catch {} }); } catch {}
}
const isFav = (id) => S.fav.includes(id);
const shopClosed = () => !!(S.data && S.data.shop && S.data.shop.closed === '1');
const canShareContact = () => !!(TG && TG.requestContact && TG.isVersionAtLeast && TG.isVersionAtLeast('6.9'));
function askContact() {
  return new Promise((res) => {
    try {
      TG.requestContact((ok, resp) => {
        const ph = ok && resp && resp.responseUnsafe && resp.responseUnsafe.contact && resp.responseUnsafe.contact.phone_number;
        res(ph ? (String(ph).startsWith('+') ? String(ph) : '+' + ph) : null);
      });
    } catch { res(null); }
  });
}
const discount = (p) => (p.old_price && p.old_price > p.price ? Math.round((1 - p.price / p.old_price) * 100) : 0);
function cartCount() { return S.cart.reduce((s, c) => s + c.qty, 0); }
function cartLines() {
  return S.cart.map((c) => {
    const f = findVariant(c.variant_id);
    return f ? { ...c, p: f.p, v: f.v, ok: f.p.active !== false && f.v.stock >= c.qty && f.v.stock > 0 } : { ...c, ok: false };
  });
}
function cartTotal() { return cartLines().reduce((s, l) => s + (l.p ? l.p.price * l.qty : 0), 0); }
function chartFor(p) {
  const id = p.size_chart_id || ((S.data.categories || []).find((c) => c.id === p.category_id) || {}).size_chart_id;
  return (S.data.size_charts || []).find((c) => c.id === id) || null;
}

// ---------------------------------------------------------------- маршрутизация
let navDepth = 0;
function go(hash, replace = false) {
  if (replace) location.replace(hash); else { navDepth++; location.hash = hash; }
}
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [path, q] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  return { parts, q: new URLSearchParams(q || '') };
}
function goBack() {
  if (navDepth > 0) { navDepth--; history.back(); return; }
  const { parts } = route();
  if (parts[0] === 'admin' && parts.length > 1) go('#/admin', true);
  else if (parts[0] === 'checkout') go('#/cart', true);
  else go('#/', true);
}
window.addEventListener('hashchange', () => { closeSheet(); render(true); });

// ---------------------------------------------------------------- отрисовка
function setBottom(html) { $bottom.innerHTML = html ? `<div class="bottom"><div class="in">${html}</div></div>` : ''; }

async function render(scrollTop = false) {
  const { parts } = route();
  if (TG && TG.BackButton) { if (parts.length) TG.BackButton.show(); else TG.BackButton.hide(); }
  if (!S.data) return;
  let html = '';
  setBottom('');
  try {
    const gate = shopClosed() && !isStaff() && !['me', 'orders'].includes(parts[0] || '');
    if (gate) html = viewSoon();
    else switch (parts[0] || '') {
      case '': html = viewCatalog(); break;
      case 'p': html = viewProduct(parts[1]); break;
      case 'cart': html = viewCart(); break;
      case 'checkout': html = viewCheckout(); break;
      case 'orders': html = await viewOrders(); break;
      case 'me': html = viewProfile(); break;
      case 'fav': html = viewFav(); break;
      case 'admin':
        if (!isStaff()) { go('#/', true); return; }
        html = await viewAdmin(parts.slice(1));
        break;
      default: go('#/', true); return;
    }
  } catch (e) {
    console.error(e);
    html = `<div class="empty">${esc(errText(e.message))}<div class="mt16"><button class="btn light sm" data-a="reload">${t('retry')}</button></div></div>`;
  }
  $app.innerHTML = (DEMO ? `<div class="demo-bar">${t('demo')}</div>` : '') + html;
  if (scrollTop) window.scrollTo(0, 0);
  afterRender(parts);
}

function afterRender(parts) {
  if (parts[0] === 'p') bindGallery();
}

function header() {
  const n = cartCount();
  return `<div class="top">
    <div class="brand"><img src="img/logo.png" alt="ZAREX"><div class="grow"><div class="t1">${esc((S.data.shop && S.data.shop.name) || 'ZAREX')}</div><div class="t2">${String((S.data.shop && S.data.shop.tagline) || 'Activewear · Бухара').split('·').map((x) => `<span>${esc(x.trim())}</span>`).join('')}</div></div></div>
    <div class="row" style="gap:8px">
      ${isStaff() ? `<a class="iconbtn" href="#/admin" aria-label="${t('admin')}">${icon('gear')}</a>` : ''}
      <a class="iconbtn" href="#/me" aria-label="${t('profile')}">${icon('user')}${S.fav.length ? `<span class="dot"></span>` : ''}</a>
      <a class="iconbtn" href="#/cart" aria-label="${t('cart')}">${icon('cart')}${n ? `<span class="badge">${n}</span>` : ''}</a>
    </div>
  </div>`;
}

// ---------- каталог
function viewCatalog() {
  const on = sectionsOn();
  if (!on.includes(S.section)) { S.section = on[0]; store.set('section', S.section); }
  const sec = S.section;
  const all = products().filter((p) => p.section === sec);
  const cats = (S.data.categories || []).filter((c) => (c.sections || []).includes(sec) && all.some((p) => p.category_id === c.id));
  if (S.category && !cats.some((c) => c.id === S.category)) S.category = null;

  let list = all;
  if (S.category) list = list.filter((p) => p.category_id === S.category);
  if (S.tag) list = list.filter((p) => (p.tags || []).includes(S.tag));
  if (sec === 'kids' && S.kidsAge) list = list.filter((p) => (p.variants || []).some((v) => norm(v.size) === norm(S.kidsAge) && v.stock > 0));
  if (S.favOnly) list = list.filter((p) => isFav(p.id));
  // сортировка; товары в наличии всегда выше
  const ord = { new: (a, b) => String(b.created_at).localeCompare(String(a.created_at)), cheap: (a, b) => a.price - b.price, exp: (a, b) => b.price - a.price }[S.sort];
  list = list.slice();
  if (ord) list.sort(ord);
  list.sort((a, b) => (stockOf(b) > 0) - (stockOf(a) > 0));
  const favN = all.filter((p) => isFav(p.id)).length;
  const tools = `<div class="row between mt12" style="gap:8px"><a class="chip" href="#/fav" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:inherit">${icon('heart', 2)} ${t('fav')}${S.fav.length ? ` · ${S.fav.length}` : ''}</a>
    <select class="sortsel" data-sort aria-label="sort">${['default', 'new', 'cheap', 'exp'].map((k) => `<option value="${k}" ${S.sort === k ? 'selected' : ''}>${t('sort_' + k)}</option>`).join('')}</select></div>`;

  const tags = ['gym', 'run', 'daily'].filter((tg) => all.some((p) => (p.tags || []).includes(tg)));

  let bento = '';
  if (cats.length) {
    const tiles = cats.map((c, i) => {
      const cnt = all.filter((p) => p.category_id === c.id).length;
      const on = S.category === c.id ? ' on' : '';
      if (i === 0 && cats.length >= 3) {
        return `<button class="tile big${on}" data-a="cat" data-id="${c.id}"><div class="cnt">${t('items_n', cnt)}</div><div><div class="nm">${esc(catName(c))}</div><div class="go mt8">${t('see')}</div></div></button>`;
      }
      return `<button class="tile${on}" data-a="cat" data-id="${c.id}">${icon(c.icon)}<div><div class="nm">${esc(catName(c))}</div><div class="cnt">${t('items_n', cnt)}</div></div></button>`;
    }).join('');
    bento = `<div class="bento mt12">${tiles}</div>`;
  }

  const kids = sec === 'kids' ? `<div class="card mt12"><div class="b">${t('kids_age_q')}</div><div class="small muted">${t('kids_age_hint')}</div>
    <div class="sizes kids mt12">${KIDS_AGES.map((a) => `<button class="size${S.kidsAge === a ? ' on' : ''}" data-a="age" data-v="${esc(a)}">${esc(ageLabel(a))}<span class="s2">${AGE_H[a]}</span></button>`).join('')}</div></div>` : '';

  const chips = tags.length ? `<div class="chips mt12"><button class="chip${!S.tag ? ' on' : ''}" data-a="tag" data-v="">${t('all')}</button>${tags.map((x) => `<button class="chip${S.tag === x ? ' on' : ''}" data-a="tag" data-v="${x}">${t('tag_' + x)}</button>`).join('')}</div>` : '';

  const grid = list.length ? `<div class="grid2 mt12">${list.map(productCard).join('')}</div>` : `<div class="empty">${icon(S.favOnly ? 'heart' : 'box', 1.4)}${S.favOnly ? t('fav_empty') : t('empty_cat')}</div>`;

  if (S.cart.length) setBottom(`<a class="btn between" href="#/cart"><span>${t('cart')} · ${cartCount()}</span><span>${money(cartTotal())}</span></a>`);

  const closedNote = shopClosed() ? `<a class="card mt12 small" href="#/admin/settings" style="display:block;background:var(--warnbg);color:var(--warn);font-weight:700;text-decoration:none">🔒 Магазин закрыт для покупателей (режим «Скоро открытие»). Вы видите его как сотрудник. Открыть — в Настройках.</a>` : '';
  return `${header()}${closedNote}
    ${on.length > 1 ? `<div class="seg mt12" style="grid-template-columns:repeat(${on.length},1fr)">${on.map((s) => `<button class="${sec === s ? 'on' : ''}" data-a="section" data-v="${s}">${t(s)}</button>`).join('')}</div>` : ''}
    ${kids}${bento}${chips}${all.length ? tools : ''}${grid}`;
}

function productCard(p) {
  const c = coverOf(p);
  const n = gallery(p).all.length;
  const st = stockOf(p);
  const sold = st <= 0;
  const d = discount(p);
  return `<a class="pcard" href="#/p/${p.id}">
    <div class="pimg">${c ? `<img src="${esc(c.thumb || c.url)}" alt="" loading="lazy">` : ph(catIcon(p.category_id))}
      ${n > 1 ? `<span class="tag">${n} ${t('photos')}</span>` : ''}${p.is_new ? `<span class="tag new">${t('new_badge')}</span>` : ''}
      ${sold ? `<div class="soldout">${t('sold_out')}</div>` : ''}
      <button class="favbtn${isFav(p.id) ? ' on' : ''}" data-a="fav" data-id="${p.id}" aria-label="${t('fav')}">${icon('heart', 2)}</button></div>
    <div class="pname">${esc(p.name)}</div>
    <div class="pprice">${money(p.price)}${d ? `<span class="strike">${money(p.old_price)}</span><span class="disc">−${d}%</span>` : ''}</div>
    ${!sold && st <= 3 ? `<div class="lowst">${t('only_left', st)}</div>` : ''}
  </a>`;
}

// ---------- «скоро открытие» (магазин закрыт для покупателей, сотрудники работают как обычно)
function viewSoon() {
  const ig = (S.data.shop && S.data.shop.instagram) || '';
  return `<div class="soon"><img src="img/logo.png" alt="ZAREX"><div class="h1 mt16">${t('soon_t')}</div>
    <div class="muted mt8" style="line-height:1.5;max-width:300px">${t('soon_d')}</div>
    ${ig ? `<a class="btn light sm mt16" style="width:auto;padding:0 18px" data-a="extlink" data-url="https://instagram.com/${esc(ig)}" href="https://instagram.com/${esc(ig)}">${t('soon_ig')} · @${esc(ig)}</a>` : ''}
    <a class="small muted mt16" href="#/me" style="text-decoration:underline">${t('profile')}</a></div>`;
}

// ---------- профиль покупателя
function viewProfile() {
  const me = S.data.me || {};
  const f = S.form;
  const nm = me.first_name || '';
  const row = (href, ic, title, hint, extra = '') => `<a class="prow" href="${href}"><span class="pic">${icon(ic)}</span><span class="grow"><span class="b">${title}</span><span class="small muted" style="display:block;margin-top:2px">${hint}</span></span>${extra}${icon('chev', 2)}</a>`;
  return `<div class="row"><button class="iconbtn" data-a="back">${icon('back', 2)}</button><div class="h1">${t('profile')}</div></div>
  ${nm ? `<div class="small muted mt8">${esc(nm)}${me.tg_id ? ' · ID ' + me.tg_id : ''}</div>` : ''}
  <div class="card mt12" style="padding:6px 14px">
    ${row('#/orders', 'box', t('my_orders'), t('orders_hint'))}
    ${row('#/fav', 'heart', t('fav'), t('fav_hint'), S.fav.length ? `<span class="cnt">${S.fav.length}</span>` : '')}
  </div>
  <div class="card mt12"><div class="b">${t('my_data')}</div><div class="small muted">${t('my_data_hint')}</div>
    <label class="field"><span>${t('name')}</span><input class="inp" data-f="name" value="${esc(f.name)}" autocomplete="name" maxlength="80"></label>
    <label class="field"><span>${t('phone')}</span><input class="inp" data-f="phone" value="${esc(f.phone)}" type="tel" inputmode="tel" autocomplete="tel" maxlength="20"></label>
    ${canShareContact() ? `<button class="btn sm light mt8" style="background:var(--bg)" data-a="sharephone">${icon('phone')} ${t('share_phone')}</button>` : ''}
    <button class="btn sm mt12" data-a="saveprofile">${t('save')}</button>
  </div>
  <div class="card mt12 row between"><div class="b">${t('language')}</div>
    <div class="seg" style="grid-template-columns:1fr 1fr;width:150px"><button class="${LANG === 'ru' ? 'on' : ''}" data-a="setlang" data-v="ru">RU</button><button class="${LANG === 'uz' ? 'on' : ''}" data-a="setlang" data-v="uz">UZ</button></div></div>`;
}

function viewFav() {
  const list = S.fav.map((id) => findProduct(id)).filter(Boolean);
  const head = `<div class="row"><button class="iconbtn" data-a="back">${icon('back', 2)}</button><div class="h1">${t('fav')}</div></div>`;
  if (!list.length) return head + `<div class="empty">${icon('heart', 1.4)}${t('fav_empty')}<div class="mt16"><a class="btn light sm" href="#/">${t('to_catalog')}</a></div></div>`;
  if (S.cart.length) setBottom(`<a class="btn between" href="#/cart"><span>${t('cart')} · ${cartCount()}</span><span>${money(cartTotal())}</span></a>`);
  return head + `<div class="small muted mt8">${t('all_sections')} · ${list.length}</div><div class="grid2 mt12">${list.map(productCard).join('')}</div>`;
}

// ---------- карточка товара
function viewProduct(id) {
  const p = findProduct(id);
  if (!p) return `<div class="empty">${icon('box', 1.4)}${t('sold_out')}<div class="mt16"><a class="btn light sm" href="#/">${t('to_catalog')}</a></div></div>`;
  if (S.prod.id !== id) S.prod = { id, color: null, size: null, slide: 0, detail: null };
  const g = gallery(p);
  const base = pinBase(p);
  const pins = g.det.filter((d) => d.pin_x !== null && d.pin_x !== undefined && d.pin_y !== null && d.pin_y !== undefined);
  const cat = (S.data.categories || []).find((c) => c.id === p.category_id);

  const slides = g.all.length ? g.all.map((im, i) => `<div class="slide" data-i="${i}"><img src="${esc(im.url)}" alt="" ${i > 1 ? 'loading="lazy"' : ''}>${
      base && im.id === base.id ? pins.map((d) => `<button class="pin${S.prod.detail === d.id ? ' on' : ''}" style="left:${d.pin_x}%;top:${d.pin_y}%" data-a="pin" data-id="${d.id}" aria-label="${esc(d.title)}">${S.prod.detail === d.id ? esc(d.title || t('detail')) : '+'}</button>`).join('') : ''
    }</div>`).join('') : `<div class="slide">${ph(catIcon(p.category_id))}</div>`;
  const thumbs = g.all.length > 1 ? `<div class="thumbs">${g.all.map((im, i) => `<button class="thumb${i === S.prod.slide ? ' on' : ''}" data-a="slide" data-i="${i}" aria-label="${esc(t(im.kind))}"><img src="${esc(im.thumb || im.url)}" alt=""></button>`).join('')}</div>` : '';
  const curKind = g.all[S.prod.slide] ? g.all[S.prod.slide].kind : null;

  const det = g.det.length ? `<div class="mt16"><div class="row between"><div class="b">${t('details_title')}</div>${pins.length ? `<div class="small muted">${t('details_hint')}</div>` : ''}</div>
    <div class="details mt8">${g.det.map((d) => `<button class="dcard${S.prod.detail === d.id ? ' on' : ''}" data-a="detail" data-id="${d.id}"><div class="im"><img src="${esc(d.thumb || d.url)}" alt="" loading="lazy"></div><div class="nm">${esc(d.title || t('detail'))}</div></button>`).join('')}</div>
    ${(() => { const d = g.det.find((x) => x.id === S.prod.detail); return d && (d.description || d.title) ? `<div class="ddesc"><b>${esc(d.title)}.</b> ${esc(d.description)}</div>` : ''; })()}
  </div>` : '';

  // цвета и размеры
  const vars = (p.variants || []).filter((v) => v.active !== false);
  const colors = [...new Set(vars.map((v) => v.color).filter(Boolean))];
  if (colors.length && !colors.includes(S.prod.color)) S.prod.color = (vars.find((v) => v.stock > 0 && v.color) || vars[0]).color;
  const sizeVars = colors.length ? vars.filter((v) => v.color === S.prod.color) : vars;
  if (S.prod.size && !sizeVars.some((v) => v.size === S.prod.size && v.stock > 0)) S.prod.size = null;
  if (!S.prod.size && sizeVars.filter((v) => v.stock > 0).length === 1) S.prod.size = sizeVars.find((v) => v.stock > 0).size;
  const isKids = p.section === 'kids';
  const chart = chartFor(p);
  const sel = sizeVars.find((v) => v.size === S.prod.size);

  const specs = [['composition', p.composition], ['density', p.density], ['care', p.care]].filter((x) => x[1]);

  const html = `
    <div class="gal">
      <div class="slides" id="slides">${slides}</div>
      <button class="iconbtn back" data-a="back" aria-label="Назад">${icon('back', 2)}</button>
      <button class="iconbtn favtop${isFav(p.id) ? ' on' : ''}" data-a="fav" data-id="${p.id}" aria-label="${t('fav')}">${icon('heart', 2)}</button>
      ${curKind ? `<div class="label" id="slabel">${esc(t(curKind))}</div>` : ''}
      ${thumbs}
    </div>
    ${det}
    <div class="mt16">
      ${cat ? `<div class="tiny b muted" style="letter-spacing:1.5px;text-transform:uppercase">${esc(catName(cat))} · ${t(p.section)}</div>` : ''}
      <div class="h1 mt8" style="font-size:21px;line-height:1.2">${esc(p.name)}</div>
      <div class="row mt8" style="align-items:baseline"><div class="xb" style="font-size:21px">${money(p.price)}</div>${discount(p) ? `<div class="strike">${money(p.old_price)}</div><span class="disc">−${discount(p)}%</span>` : ''}</div>
    </div>
    ${colors.length > 1 ? `<div class="mt16"><div class="small b">${t('color')}</div><div class="colors mt8">${colors.map((c) => `<button class="chip${c === S.prod.color ? ' on' : ''}" data-a="color" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>` : (colors.length === 1 ? `<div class="small muted mt8">${t('color')}: ${esc(colors[0])}</div>` : '')}
    <div class="mt16"><div class="row between"><div class="small b">${isKids ? t('age') : t('size')}</div>${chart ? `<button class="small b" style="text-decoration:underline" data-a="chart">${t('size_chart')}</button>` : ''}</div>
      <div class="sizes${isKids ? ' kids' : ''} mt8">${sizeVars.map((v) => `<button class="size${S.prod.size === v.size ? ' on' : ''}" data-a="size" data-v="${esc(v.size)}" ${v.stock > 0 ? '' : 'disabled'}>${esc(sizeLabel(v.size))}${isKids && AGE_H[v.size] ? `<span class="s2">${AGE_H[v.size]}</span>` : ''}</button>`).join('') || `<div class="small muted">${t('sold_out')}</div>`}</div>
      ${sel && sel.stock > 0 && sel.stock <= 3 ? `<div class="small mt8" style="color:var(--warn);font-weight:700">${t('only_left', sel.stock)}</div>` : ''}
    </div>
    ${p.description ? `<div class="desc mt16">${esc(p.description)}</div>` : ''}
    ${specs.length ? `<div class="specs mt16">${specs.map(([k, v]) => `<div class="spec"><div class="k">${t(k)}</div><div class="v">${esc(v)}</div></div>`).join('')}</div>` : ''}
    <div class="card mt16 row small" style="gap:10px">${icon('truck')}<div class="grow" style="line-height:1.4">${t('deliv_hint')}</div></div>`;

  const inCart = sel && S.cart.some((c) => c.variant_id === sel.id);
  if (!vars.some((v) => v.stock > 0)) setBottom(`<button class="btn" disabled>${t('sold_out')}</button>`);
  else if (!sel) setBottom(`<button class="btn" data-a="needsize">${t('choose_size')}</button>`);
  else if (inCart) setBottom(`<a class="btn light" href="#/cart">${t('go_cart')} · ${cartCount()}</a>`);
  else setBottom(`<button class="btn" data-a="add" data-id="${sel.id}">${t('add_to_cart')} · ${esc(sizeLabel(sel.size))}</button>`);
  return html;
}

function bindGallery() {
  const el = document.getElementById('slides');
  if (!el) return;
  if (S.prod.slide) el.scrollLeft = S.prod.slide * el.clientWidth;
  let tm;
  el.addEventListener('scroll', () => {
    clearTimeout(tm);
    tm = setTimeout(() => {
      const i = Math.round(el.scrollLeft / el.clientWidth);
      if (i === S.prod.slide) return;
      S.prod.slide = i;
      document.querySelectorAll('.thumb').forEach((b, j) => b.classList.toggle('on', j === i));
      const p = findProduct(S.prod.id); const im = p && gallery(p).all[i];
      const lb = document.getElementById('slabel'); if (lb && im) lb.textContent = t(im.kind);
    }, 60);
  }, { passive: true });
}
function scrollToSlide(i) {
  const el = document.getElementById('slides');
  S.prod.slide = i;
  if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
}

// ---------- корзина
function viewCart() {
  const lines = cartLines();
  if (!lines.length) return `<div class="row"><button class="iconbtn" data-a="back">${icon('back', 2)}</button><div class="h1">${t('cart')}</div></div>
    <div class="empty">${icon('cart', 1.4)}${t('cart_empty')}<div class="mt16"><a class="btn light sm" href="#/">${t('to_catalog')}</a></div></div>`;
  const total = cartTotal();
  const bad = lines.some((l) => !l.ok);
  setBottom(`<a class="btn between${bad ? ' disabled' : ''}" ${bad ? '' : 'href="#/checkout"'} style="${bad ? 'opacity:.45;pointer-events:none' : ''}"><span>${t('checkout')}</span><span>${money(total)}</span></a>`);
  return `<div class="row"><button class="iconbtn" data-a="back">${icon('back', 2)}</button><div class="h1">${t('cart')}</div><div class="small muted" style="margin-left:auto">${cartCount()} ${t('pcs')}</div></div>
    <div class="mt16" style="display:flex;flex-direction:column;gap:10px">${lines.map((l) => {
      if (!l.p) return `<div class="citem"><div class="im">${ph()}</div><div class="grow" style="padding:6px 4px"><div class="small" style="color:var(--bad);font-weight:700">${t('unavailable')}</div><button class="small b mt8" style="text-decoration:underline" data-a="rm" data-id="${l.variant_id}">${t('remove')}</button></div></div>`;
      const c = coverOf(l.p);
      return `<div class="citem">
        <a class="im" href="#/p/${l.p.id}">${c ? `<img src="${esc(c.thumb || c.url)}" alt="">` : ph(catIcon(l.p.category_id))}</a>
        <div class="grow" style="display:flex;flex-direction:column;justify-content:space-between;padding:4px 4px 4px 0">
          <div><div class="b" style="font-size:14px;line-height:1.25">${esc(l.p.name)}</div>
            <div class="small muted mt8" style="margin-top:4px">${esc(sizeLabel(l.v.size))}${l.v.color ? ' · ' + esc(l.v.color) : ''}</div>
            ${!l.ok ? `<div class="small" style="color:var(--bad);font-weight:700;margin-top:4px">${l.v.stock > 0 ? t('only_left', l.v.stock) : t('unavailable')}</div>` : ''}</div>
          <div class="row between mt8"><div class="xb">${money(l.p.price * l.qty)}</div>
            <div class="stepper"><button data-a="qty" data-id="${l.variant_id}" data-d="-1" aria-label="−">−</button><span>${l.qty}</span><button data-a="qty" data-id="${l.variant_id}" data-d="1" aria-label="+">+</button></div></div>
        </div></div>`;
    }).join('')}</div>
    <div class="card mt12 row small" style="gap:10px">${icon('truck')}<div class="grow" style="line-height:1.4">${t('deliv_hint')}</div></div>
    <div class="card mt12 sum"><div class="row between"><span>${t('goods')}</span><span>${money(total)}</span></div>
      <div class="row between"><span>${t('delivery')}</span><span>${t('next_step')}</span></div>
      <div class="row between tot"><span>${t('total')}</span><span>${money(total)}</span></div></div>`;
}

// ---------- оформление
function deliveryPrice() {
  if (S.form.delivery_type !== 'bukhara') return 0;
  return Number((S.data.delivery || {}).bukhara_price || 0);
}
function viewCheckout() {
  if (!S.cart.length) { go('#/cart', true); return ''; }
  const f = S.form;
  const pay = S.data.payment || {};
  const dl = S.data.delivery || {};
  const items = cartTotal();
  const dp = deliveryPrice();
  setBottom(`<button class="btn between" data-a="order" ${S.sending ? 'disabled' : ''}><span>${S.sending ? t('sending') : t('confirm_order')}</span><span>${money(items + dp)}</span></button>`);
  const bp = Number(dl.bukhara_price || 0);
  return `<div class="row"><button class="iconbtn" data-a="back">${icon('back', 2)}</button><div class="h1">${t('checkout')}</div></div>
  <div class="card mt12"><div class="b">${t('contacts')}</div>
    <label class="field"><span>${t('name')}</span><input class="inp" data-f="name" value="${esc(f.name)}" autocomplete="name" maxlength="80"></label>
    <label class="field"><span>${t('phone')}</span><input class="inp" data-f="phone" value="${esc(f.phone)}" type="tel" inputmode="tel" autocomplete="tel" maxlength="20"></label>
    ${canShareContact() && String(f.phone).replace(/\D/g, '').length < 12 ? `<button class="btn sm light mt8" style="background:var(--bg)" data-a="sharephone">${icon('phone')} ${t('share_phone')}</button>` : ''}
  </div>
  <div class="card mt12"><div class="b">${t('delivery')}</div>
    <div class="opt2 mt8">
      <button class="opt${f.delivery_type === 'bukhara' ? ' on' : ''}" data-a="dtype" data-v="bukhara"><div class="t">${t('bukhara')}</div><div class="d">${t('bukhara_d')} · ${bp ? money(bp) : t('free')}</div></button>
      <button class="opt${f.delivery_type === 'region' ? ' on' : ''}" data-a="dtype" data-v="region"><div class="t">${t('region')}</div><div class="d">${t('region_d')}</div></button>
    </div>
    ${f.delivery_type === 'region' ? `<label class="field"><span>${t('city')}</span><input class="inp" data-f="city" value="${esc(f.city)}" list="cities" maxlength="80"></label>
      <datalist id="cities">${['Ташкент', 'Самарканд', 'Навои', 'Карши', 'Ургенч', 'Хива', 'Нукус', 'Джизак', 'Гулистан', 'Термез', 'Андижан', 'Наманган', 'Фергана', 'Коканд', 'Каган', 'Гиждуван'].map((c) => `<option value="${c}">`).join('')}</datalist>` : ''}
    <label class="field"><span>${f.delivery_type === 'region' ? t('bts_point') : t('address_bukhara')}</span><input class="inp" data-f="address" value="${esc(f.address)}" maxlength="300"></label>
    <div class="small muted mt8" style="line-height:1.4">${esc(f.delivery_type === 'region' ? dl.region_note || '' : dl.bukhara_note || '')}</div>
    <label class="field"><span>${t('comment')}</span><input class="inp" data-f="comment" value="${esc(f.comment)}" maxlength="500"></label>
  </div>
  <div class="card mt12"><div class="row between"><div class="b">${t('pay_title')}</div><div class="tiny muted">${t('pay_soon')}</div></div>
    ${pay.card_number ? `<div class="cardnum mt8"><span>${esc(pay.card_number)}</span><button data-a="copy">${t('copy')}</button></div>${pay.card_holder ? `<div class="small muted mt8">${esc(pay.card_holder)}</div>` : ''}` : `<div class="small muted mt8">${t('card_missing')}</div>`}
    ${pay.note ? `<div class="small mt8" style="line-height:1.4">${esc(pay.note)}</div>` : ''}
    <button class="drop mt12" data-a="pickreceipt">${S.receipt ? `<img src="${S.receipt.url}" alt=""> ${t('receipt_attached')} · <u>${t('change')}</u>` : `${icon('upload')} ${t('attach_receipt')}`}</button>
    <div class="tiny muted mt8">${t('receipt_later')}</div>
  </div>
  <div class="card mt12 sum"><div class="row between"><span>${t('goods')}</span><span>${money(items)}</span></div>
    <div class="row between"><span>${t('delivery')}</span><span>${f.delivery_type === 'region' ? t('bts_pay') : dp ? money(dp) : t('free')}</span></div>
    <div class="row between tot"><span>${t('to_pay')}</span><span>${money(items + dp)}</span></div></div>`;
}

async function submitOrder() {
  if (S.sending) return;
  const f = S.form;
  const digits = f.phone.replace(/\D/g, '');
  const errs = [];
  if (f.name.trim().length < 2) errs.push('NAME_REQUIRED');
  if (digits.length < 9) errs.push('PHONE_REQUIRED');
  if (f.delivery_type === 'region' && f.city.trim().length < 2) errs.push('CITY_REQUIRED');
  if (f.address.trim().length < 3) errs.push('ADDRESS_REQUIRED');
  if (errs.length) { haptic('err'); toast(errText(errs[0])); return; }
  store.set('form', { name: f.name, phone: f.phone, delivery_type: f.delivery_type, city: f.city, address: f.address });
  S.sending = true; render();
  try {
    const { order } = await api('create_order', {
      items: S.cart.map((c) => ({ variant_id: c.variant_id, qty: c.qty })),
      delivery: { name: f.name, phone: f.phone, delivery_type: f.delivery_type, city: f.city, address: f.address, comment: f.comment },
    });
    if (S.receipt) {
      try { await api('upload_receipt', { order_id: order.id, image: S.receipt.b64 }); } catch (e) { toast(errText(e.message)); }
    }
    S.cart = []; saveCart(); S.receipt = null; S.form.comment = ''; S.orders = null;
    haptic('ok');
    S.sending = false;
    loadAll().catch(() => {});
    go(`#/orders?new=${order.id}`, true);
  } catch (e) {
    S.sending = false;
    haptic('err');
    toast(errText(e.message));
    if (/OUT_OF_STOCK|ITEM_UNAVAILABLE/.test(e.message)) { await loadAll().catch(() => {}); go('#/cart', true); }
    else render();
  }
}

// ---------- мои заказы
const STEPS = ['new', 'paid', 'shipped', 'delivered'];
async function viewOrders() {
  if (!S.orders) S.orders = (await api('my_orders')).orders;
  const { q } = route();
  const fresh = q.get('new');
  const head = `<div class="row"><button class="iconbtn" data-a="back">${icon('back', 2)}</button><div class="h1">${t('my_orders')}</div></div>`;
  if (!S.orders.length) return head + `<div class="empty">${icon('box', 1.4)}${t('no_orders')}<div class="mt16"><a class="btn light sm" href="#/">${t('to_catalog')}</a></div></div>`;
  setBottom(`<a class="btn light" href="#/">${t('to_catalog')}</a>`);
  return head + `<div class="mt16" style="display:flex;flex-direction:column;gap:12px">${S.orders.map((o, idx) => orderCard(o, fresh === o.id || (!fresh && idx === 0 && !['delivered', 'cancelled'].includes(o.status)))).join('')}</div>`;
}
function orderCard(o, expanded) {
  const minis = `<div class="minis">${(o.items || []).slice(0, 5).map((i) => i.image ? `<img src="${esc(i.image)}" alt="">` : `<div class="ph"></div>`).join('')}</div>`;
  const canReceipt = ['new', 'receipt_sent'].includes(o.status);
  if (!expanded) {
    return `<div class="card"><div class="row between"><div class="b">${t('order_n')}${o.number}</div><span class="pill st-${o.status}">${t('st_' + o.status)}</span></div>
      <div class="small muted mt8">${fmtDate(o.created_at)} · ${(o.items || []).reduce((s, i) => s + i.qty, 0)} ${t('pcs')} · ${money(o.total)}</div>${minis}
      ${o.status === 'new' ? `<button class="btn sm light mt12" data-a="orderreceipt" data-id="${o.id}">${icon('receipt')} ${t('upload_receipt')}</button>` : ''}</div>`;
  }
  const reached = o.status === 'cancelled' ? -1 : STEPS.indexOf(o.status === 'receipt_sent' ? 'new' : o.status);
  return `<div class="hero">
    <div class="row between"><div class="small muted">${t('order_n')}${o.number} · ${fmtDate(o.created_at)}</div><span class="pill" style="background:#fff;color:var(--ink)">${t('st_' + o.status)}</span></div>
    <div class="h1 mt12" style="font-size:21px">${route().q.get('new') === o.id ? t('thanks') : money(o.total)}</div>
    <div class="small muted mt8">${route().q.get('new') === o.id ? t('thanks_d') : (o.items || []).map((i) => `${esc(i.name)} (${esc(sizeLabel(i.size))}) × ${i.qty}`).join(', ')}</div>
    ${o.status !== 'cancelled' ? `<div class="steps">${STEPS.map((s, i) => `<div class="stp${i <= reached ? ' done' : ''}"><div><div class="dot"></div>${i < STEPS.length - 1 ? '<div class="ln"></div>' : ''}</div><div class="tx">${t('step_' + s)}${s === 'new' && o.status === 'receipt_sent' ? ' · ' + t('st_receipt_sent').toLowerCase() : ''}</div></div>`).join('')}</div>` : ''}
    ${canReceipt ? `<button class="btn sm mt12" style="background:#fff;color:var(--ink)" data-a="orderreceipt" data-id="${o.id}">${icon('receipt')} ${o.status === 'receipt_sent' ? t('reupload') : t('upload_receipt')}</button>` : ''}
  </div>`;
}

// ---------------------------------------------------------------- админка
const ST_ADMIN = { new: 'Ждёт оплату', receipt_sent: 'Проверить чек', paid: 'Оплачен', shipped: 'Отправлен', delivered: 'Доставлен', cancelled: 'Отменён' };
const ACTIONS = {
  new: [['paid', 'Оплата получена'], ['cancelled', 'Отменить']],
  receipt_sent: [['paid', 'Оплата верна'], ['new', 'Чек не подходит'], ['cancelled', 'Отменить']],
  paid: [['shipped', 'Отправлен'], ['cancelled', 'Отменить']],
  shipped: [['delivered', 'Доставлен']],
};
const KIND_RU = { front: 'Спереди', back: 'Сзади', model: 'На модели', detail: 'Деталь', other: 'Другое' };
const TAG_RU = { gym: 'Для зала', run: 'Для бега', daily: 'На каждый день' };
const SEC_RU = { women: 'Женщинам', men: 'Мужчинам', kids: 'Детям' };
const ADULT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'ONE SIZE'];
const rub = (n) => `${Number(n || 0).toLocaleString('ru-RU').replace(/ | /g, ' ')} сум`;

async function viewAdmin(parts) {
  const tab = parts[0] || 'orders';
  const tabs = `<div class="row"><a class="iconbtn" href="#/">${icon('back', 2)}</a><div class="h1">Админка</div></div>
    <div class="atabs mt12"><a href="#/admin" class="${tab === 'orders' ? 'on' : ''}">Заказы</a><a href="#/admin/products" class="${tab === 'products' || tab === 'product' ? 'on' : ''}">Товары</a><a href="#/admin/settings" class="${tab === 'settings' ? 'on' : ''}">Настройки</a></div>`;
  if (tab === 'orders' && parts[1]) return adminOrderView(parts[1]);
  if (tab === 'orders') return tabs + await adminOrdersView();
  if (tab === 'products') return tabs + await adminProductsView();
  if (tab === 'product') return adminProductEdit(parts[1]);
  if (tab === 'settings') return tabs + await adminSettingsView();
  return tabs;
}

async function adminOrdersView() {
  const A = S.admin;
  if (!A.orders) { const r = await api('admin_orders', { status: A.status }); A.orders = r.orders; A.counts = r.counts || {}; }
  const filters = [['all', 'Все'], ['receipt_sent', 'Проверить чек'], ['new', 'Ждут оплату'], ['paid', 'Собрать'], ['shipped', 'В пути'], ['delivered', 'Доставлены'], ['cancelled', 'Отменены']];
  const chips = `<div class="chips wrap mt12">${filters.map(([k, l]) => `<button class="chip${A.status === k ? ' on' : ''}" data-a="afilter" data-v="${k}">${l}${k !== 'all' && A.counts[k] ? ` · ${A.counts[k]}` : ''}</button>`).join('')}</div>`;
  const list = A.orders.length ? A.orders.map((o) => `<a class="arow" href="#/admin/orders/${o.id}">
      <div class="grow"><div class="row between"><div class="b">№${o.number} · ${esc(o.name)}</div><span class="pill st-${o.status}">${ST_ADMIN[o.status]}</span></div>
      <div class="small muted" style="margin-top:4px">${fmtDate(o.created_at)} · ${o.delivery_type === 'bukhara' ? 'Бухара' : 'BTS → ' + esc(o.city)} · <b style="color:var(--ink)">${rub(o.total)}</b></div>
      <div class="small muted ellipsis" style="margin-top:2px">${(o.items || []).map((i) => `${esc(i.name)} ${esc(i.size)}×${i.qty}`).join(', ')}</div></div></a>`).join('')
    : `<div class="empty">${icon('box', 1.4)}Заказов с этим статусом нет</div>`;
  return chips + `<div class="mt12" style="display:flex;flex-direction:column;gap:8px">${list}</div>`;
}

async function adminOrderView(id) {
  const r = await api('admin_order', { id });
  const o = r.order;
  S.admin.current = o;
  const tgLink = o.customer && o.customer.username ? `https://t.me/${o.customer.username}` : null;
  const acts = ACTIONS[o.status] || [];
  const ev = (o.events || []).map((e) => `<div class="small" style="margin-top:6px"><span class="muted">${fmtDate(e.created_at)}</span> · ${ST_ADMIN[e.status] || e.status}${e.note ? ' — ' + esc(e.note) : ''}</div>`).join('');
  if (acts.length) setBottom(`<div style="display:grid;grid-template-columns:repeat(${Math.min(acts.length, 2)},1fr);gap:8px">${acts.map(([s, l]) => `<button class="btn sm${s === 'cancelled' ? ' danger' : s === 'new' ? ' light' : ''}" data-a="setst" data-id="${o.id}" data-v="${s}">${l}</button>`).join('')}</div>`);
  return `<div class="row"><a class="iconbtn" href="#/admin">${icon('back', 2)}</a><div class="h1">Заказ №${o.number}</div><span class="pill st-${o.status}" style="margin-left:auto">${ST_ADMIN[o.status]}</span></div>
  <div class="card mt12"><div class="b">${esc(o.name)}</div>
    <div class="mt8"><a href="tel:${esc(o.phone)}" class="b">${esc(o.phone)}</a>${tgLink ? ` · <a href="${tgLink}" data-a="tglink" data-url="${tgLink}">@${esc(o.customer.username)}</a>` : ''}</div>
    <div class="small mt8" style="line-height:1.45">${o.delivery_type === 'bukhara' ? `<b>Бухара, курьер.</b> ${esc(o.address)}` : `<b>BTS → ${esc(o.city)}.</b> ${esc(o.address)}<br><span class="muted">Доставку платит покупатель при получении</span>`}</div>
    ${o.comment ? `<div class="small mt8">💬 ${esc(o.comment)}</div>` : ''}
    <div class="small muted mt8">${fmtDate(o.created_at)}</div></div>
  <div class="card mt12">${(o.items || []).map((i) => `<div class="row" style="margin-bottom:10px;align-items:flex-start"><div style="width:52px;height:60px;border-radius:12px;overflow:hidden;background:var(--soft);flex:none">${i.image ? `<img src="${esc(i.image)}" alt="" style="width:100%;height:100%;object-fit:cover">` : ''}</div><div class="grow"><div class="b small" style="line-height:1.25">${esc(i.name)}</div><div class="small muted" style="margin-top:3px">${esc(i.size)}${i.color ? ' · ' + esc(i.color) : ''} × ${i.qty}</div></div><div class="b small" style="white-space:nowrap">${rub(i.price * i.qty)}</div></div>`).join('')}
    <div class="sum"><div class="row between"><span>Товары</span><span>${rub(o.items_total)}</span></div>
    <div class="row between"><span>Доставка</span><span>${o.delivery_type === 'region' ? 'в BTS' : rub(o.delivery_price)}</span></div>
    <div class="row between tot"><span>К оплате</span><span>${rub(o.total)}</span></div></div></div>
  <div class="card mt12"><div class="b">Чек</div>${o.receipt_url ? `<img class="receipt mt8" src="${esc(o.receipt_url)}" alt="Чек" data-a="openimg" data-url="${esc(o.receipt_url)}"><div class="small muted mt8">Получен ${fmtDate(o.receipt_at)}</div>` : '<div class="small muted mt8">Покупатель ещё не прикрепил чек</div>'}</div>
  <div class="card mt12"><div class="b">История</div>${ev}</div>${acts.length > 2 ? '<div style="height:60px"></div>' : ''}`;
}

async function adminProductsView() {
  const A = S.admin;
  if (!A.products) A.products = (await api('admin_products')).products;
  if (!A.meta) { const r = await api('admin_settings'); A.meta = r; A.settings = r; }
  const q = norm(A.q);
  const list = A.products.filter((p) => (A.section === 'all' || p.section === A.section) && (!q || norm(p.name).includes(q)));
  setBottom(`<button class="btn" data-a="newprod">${icon('plus', 2)} Добавить товар</button>`);
  const top = A.products.filter((p) => p.fav_count > 0).sort((a, b) => b.fav_count - a.fav_count).slice(0, 5);
  const topCard = top.length ? `<div class="card mt12"><div class="b">♥ Чаще всего в избранном</div><div class="tiny muted">Сколько покупателей сохранили товар — подсказка, что докупить или на что сделать скидку</div>
    ${top.map((p, i) => `<a class="row between mt8" href="#/admin/product/${p.id}" style="text-decoration:none;color:inherit"><span class="small">${i + 1}. ${esc(p.name)}</span><b class="small" style="color:#C8102E">♥ ${p.fav_count}</b></a>`).join('')}</div>` : '';
  return topCard + `<div class="row mt12" style="gap:8px"><input class="inp" style="background:#fff" placeholder="Поиск по названию" data-f="admin.q" value="${esc(A.q)}"></div>
    <div class="chips wrap mt8">${[['all', 'Все'], ['women', 'Женщинам'], ['men', 'Мужчинам'], ['kids', 'Детям']].map(([k, l]) => `<button class="chip${A.section === k ? ' on' : ''}" data-a="asec" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="mt12" style="display:flex;flex-direction:column;gap:8px">${list.length ? list.map((p) => {
      const c = coverOf(p); const st = stockOf(p);
      return `<div class="arow"><a href="#/admin/product/${p.id}" class="row grow" style="text-decoration:none;color:inherit"><div class="im">${c ? `<img src="${esc(c.thumb || c.url)}" alt="">` : ''}</div>
        <div class="grow"><div class="b small" style="line-height:1.25">${esc(p.name)}</div><div class="small muted" style="margin-top:3px">${SEC_RU[p.section]} · ${rub(p.price)}</div>
        <div class="small" style="margin-top:3px;color:${st ? 'var(--ok)' : 'var(--bad)'};font-weight:700">${st ? 'Остаток: ' + st + ' шт.' : 'Нет в наличии'} · ${(p.images || []).length} фото${p.fav_count ? ` · <span style="color:#C8102E">♥ ${p.fav_count}</span>` : ''}</div></div></a>
        <button class="switch${p.active ? ' on' : ''}" data-a="toggleprod" data-id="${p.id}" aria-label="Показывать в магазине"></button></div>`;
    }).join('') : `<div class="empty">${icon('box', 1.4)}Товаров пока нет. Нажмите «Добавить товар».</div>`}</div>`;
}

function blankProduct() {
  return { product: { id: null, section: 'women', category_id: null, name: '', description: '', price: '', old_price: '', composition: '', density: '', care: '', tags: [], is_new: true, active: false, size_chart_id: null }, variants: [], images: [] };
}
function editFrom(p) {
  return {
    product: { id: p.id, section: p.section, category_id: p.category_id, name: p.name, description: p.description, price: p.price, old_price: p.old_price ?? '', composition: p.composition, density: p.density, care: p.care, tags: p.tags || [], is_new: p.is_new, active: p.active, size_chart_id: p.size_chart_id },
    variants: (p.variants || []).map((v) => ({ id: v.id, size: v.size, color: v.color, stock: v.stock, sku: v.sku || '', active: v.active })),
    images: (p.images || []).map((i) => ({ ...i })),
  };
}

function adminProductEdit(id) {
  const A = S.admin;
  if (!A.products || !A.meta) { loadAdminBasics().then(() => render()); return `<div class="loader"><div class="spin"></div></div>`; }
  if (!A.edit || A.edit._for !== id) {
    const p = id === 'new' ? null : A.products.find((x) => x.id === id);
    A.edit = p ? editFrom(p) : blankProduct();
    A.edit._for = id;
  }
  const E = A.edit; const P = E.product;
  const cats = (A.meta.categories || []).filter((c) => (c.sections || []).includes(P.section));
  const charts = A.meta.size_charts || [];
  const isKids = P.section === 'kids';
  const quick = isKids ? KIDS_AGES : ADULT_SIZES;
  setBottom(`<button class="btn" data-a="saveprod" ${A.saving ? 'disabled' : ''}>${A.saving ? 'Сохраняем…' : 'Сохранить'}</button>`);
  const imgs = E.images.slice().sort((a, b) => a.sort - b.sort);
  return `<div class="row"><a class="iconbtn" href="#/admin/products">${icon('back', 2)}</a><div class="h1">${P.id ? 'Товар' : 'Новый товар'}</div>
    ${P.id ? `<button class="iconbtn" style="margin-left:auto;color:var(--bad)" data-a="delprod" aria-label="Удалить">${icon('trash')}</button>` : ''}</div>
  <div class="card mt12">
    <div class="row between"><div class="b">Показывать в магазине</div><button class="switch${P.active ? ' on' : ''}" data-a="ptoggle" data-k="active"></button></div>
    <div class="row between mt12"><div class="b">Бейдж «Новинка»</div><button class="switch${P.is_new ? ' on' : ''}" data-a="ptoggle" data-k="is_new"></button></div>
  </div>
  <div class="card mt12"><div class="row between"><div class="b">Фото${S.admin.uploading ? ` · загружаем ${S.admin.uploading.done} из ${S.admin.uploading.total}…` : ''}</div><div class="row" style="gap:6px"><button class="btn sm light" style="width:auto;background:var(--bg)" data-a="addimg" data-mode="files" ${S.admin.uploading ? 'disabled' : ''}>Файлы</button><button class="btn sm" style="width:auto" data-a="addimg" ${S.admin.uploading ? 'disabled' : ''}>${icon('upload')} Галерея</button></div></div>
    <div class="tiny muted mt8" style="line-height:1.4">Порядок: спереди → сзади → на модели. Выберите сразу все фото товара (до 20). Первые три станут «Спереди», «Сзади», «На модели» — порядок меняется стрелками. Детали (шов, ткань, логотип) — тип «Деталь», с подписью и точкой. Оригиналы сохраняются в полном качестве, в магазине показываются облегчённые копии.</div>
    <div class="imgs mt12">${imgs.length ? imgs.map((im, i) => `<div class="imgcard">
      <div class="im"><img src="${esc(im.thumb || im.url)}" alt="">${im.pin_x !== null && im.pin_x !== undefined && im.kind === 'detail' ? `<span class="tag" style="font-size:10px">📍</span>` : ''}</div>
      <div><select class="inp" data-f="img.${im.id}.kind">${Object.entries(KIND_RU).map(([k, l]) => `<option value="${k}" ${im.kind === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
        ${im.kind === 'detail' ? `<input class="inp mt8" style="margin-top:6px" placeholder="Подпись: Двойной шов" data-f="img.${im.id}.title" value="${esc(im.title)}" maxlength="60">
          <textarea class="inp" style="margin-top:6px" placeholder="Пояснение для покупателя" data-f="img.${im.id}.description" maxlength="400">${esc(im.description)}</textarea>` : ''}
        <div class="minibtns">${i > 0 ? `<button data-a="imup" data-id="${im.id}">↑</button>` : ''}${i < imgs.length - 1 ? `<button data-a="imdown" data-id="${im.id}">↓</button>` : ''}
          ${im.kind === 'detail' ? `<button data-a="impin" data-id="${im.id}">📍 Точка</button>` : ''}<button data-a="imdel" data-id="${im.id}" style="color:var(--bad)">Удалить</button></div></div></div>`).join('') : '<div class="small muted">Фото пока нет</div>'}</div>
  </div>
  <div class="card mt12">
    <div class="seg" style="grid-template-columns:repeat(3,1fr)">${['women', 'men', 'kids'].map((s) => `<button class="${P.section === s ? 'on' : ''}" data-a="psec" data-v="${s}">${SEC_RU[s]}</button>`).join('')}</div>
    <label class="field"><span>Название</span><input class="inp" data-f="edit.product.name" value="${esc(P.name)}" maxlength="120" placeholder="Двойка oversize, чёрная"></label>
    <label class="field"><span>Категория</span><select class="inp" data-f="edit.product.category_id"><option value="">— без категории —</option>${cats.map((c) => `<option value="${c.id}" ${P.category_id === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
    <div class="opt2"><label class="field"><span>Цена, сум</span><input class="inp" data-f="edit.product.price" value="${esc(P.price)}" inputmode="numeric" placeholder="350000"></label>
      <label class="field"><span>Старая цена</span><input class="inp" data-f="edit.product.old_price" value="${esc(P.old_price)}" inputmode="numeric" placeholder="необязательно"></label></div>
${isKids ? `<div class="tiny muted mt8" style="line-height:1.4">Возраст (5–6, 7–8, 9–10 лет) выбирается в блоке ниже — для каждого возраста свой остаток. Категория — тип вещи: спорт, повседневное, верхняя.</div>` : ''}
  </div>
  <div class="card mt12"><div class="row between"><div class="b">${isKids ? 'Возраст' : 'Размеры'} и остатки</div><button class="small b" style="text-decoration:underline" data-a="vall">Добавить все</button></div>
    <div class="vrow tiny muted b" style="margin-top:10px"><span>${isKids ? 'Возраст' : 'Размер'}</span><span>Цвет</span><span>Остаток</span><span></span></div>
    ${E.variants.map((v, i) => `<div class="vrow"><input class="inp" data-f="edit.variants.${i}.size" value="${esc(v.size)}" list="szl"><input class="inp" data-f="edit.variants.${i}.color" value="${esc(v.color)}" placeholder="чёрный"><input class="inp" data-f="edit.variants.${i}.stock" value="${esc(v.stock)}" inputmode="numeric"><button class="xbtn" data-a="vdel" data-i="${i}" aria-label="Удалить">${icon('x', 2)}</button></div>`).join('')}
    <datalist id="szl">${quick.map((s) => `<option value="${s}">`).join('')}</datalist>
    <div class="chips mt12">${quick.map((s) => `<button class="chip" style="background:var(--bg)" data-a="vadd" data-v="${esc(s)}">+ ${esc(s)}</button>`).join('')}</div>
    <div class="tiny muted mt8">Один цвет — оставьте поле «Цвет» одинаковым или пустым. Разные цвета — отдельная строка на каждый размер.</div>
  </div>
  <div class="card mt12"><div class="b">Описание и уход</div>
    <label class="field"><span>Описание</span><textarea class="inp" data-f="edit.product.description" maxlength="3000" placeholder="Посадка, для чего подходит, как сидит">${esc(P.description)}</textarea></label>
    <div class="opt2"><label class="field"><span>Состав</span><input class="inp" data-f="edit.product.composition" value="${esc(P.composition)}" placeholder="80% хлопок, 20% п/э"></label>
      <label class="field"><span>Плотность</span><input class="inp" data-f="edit.product.density" value="${esc(P.density)}" placeholder="320 г/м²"></label></div>
    <label class="field"><span>Уход</span><input class="inp" data-f="edit.product.care" value="${esc(P.care)}" placeholder="Стирка 30°, не отбеливать"></label>
    <div class="field"><span>Подборки</span><div class="chips">${Object.entries(TAG_RU).map(([k, l]) => `<button class="chip${P.tags.includes(k) ? ' on' : ''}" data-a="ptag" data-v="${k}">${l}</button>`).join('')}</div></div>
    <label class="field"><span>Размерная сетка</span><select class="inp" data-f="edit.product.size_chart_id"><option value="">как у категории</option>${charts.map((c) => `<option value="${c.id}" ${P.size_chart_id === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
  
  </div>
`;
}

async function loadAdminBasics() {
  const A = S.admin;
  const [p, m] = await Promise.all([A.products ? null : api('admin_products'), A.meta ? null : api('admin_settings')]);
  if (p) A.products = p.products;
  if (m) { A.meta = m; A.settings = m; }
}

async function adminSettingsView() {
  const A = S.admin;
  if (!A.settings || A.settingsStale) { A.settings = await api('admin_settings'); A.meta = A.settings; A.settingsStale = false; }
  const s = A.settings.settings || {};
  A.sf = A.sf || JSON.parse(JSON.stringify({ shop: s.shop || {}, payment: s.payment || {}, delivery: s.delivery || {}, notify: s.notify || {} }));
  const F = A.sf;
  const owner = S.data.me.role === 'owner';
  const inp = (path, label, ph2 = '', extra = '') => `<label class="field"><span>${label}</span><input class="inp" data-f="sf.${path}" value="${esc(path.split('.').reduce((o, k) => (o || {})[k], F) ?? '')}" placeholder="${esc(ph2)}" ${extra}></label>`;
  const ownerOnly = (html) => (owner ? html : '');
  const closed = (s.shop || {}).closed === '1';
  return `
  <div class="card mt12" style="${closed ? 'background:var(--warnbg)' : ''}"><div class="row between"><div><div class="b">Магазин открыт для покупателей</div>
    <div class="small muted mt8" style="line-height:1.4">${closed ? 'Сейчас закрыт: покупатели видят заставку «Скоро открытие». Вы и сотрудники работаете с товарами как обычно.' : 'Открыт: покупатели видят каталог и могут заказывать.'}</div></div>
    <button class="switch${closed ? '' : ' on'}" data-a="shopopen" style="flex:none;margin-left:12px"></button></div></div>
  <div class="card mt12"><div class="b">Разделы магазина</div>
    <div class="small muted mt8" style="line-height:1.4">Скрытый раздел и его товары не видны покупателям. Товары не удаляются — включите раздел, и всё вернётся.</div>
    ${ALL_SECTIONS.map((x) => { const offs = String((s.shop || {}).sections_off || '').split(',').filter(Boolean); const isOn = !offs.includes(x); return `<div class="row between mt12"><div>${SEC_RU[x]}</div><button class="switch${isOn ? ' on' : ''}" data-a="secttoggle" data-v="${x}"></button></div>`; }).join('')}
  </div>
  ${owner ? '' : '<div class="card mt12 small muted">Номер карты и уведомления меняет только владелец.</div>'}
  ${ownerOnly(`<div class="card mt12"><div class="b">Оплата</div>
    ${inp('payment.card_number', 'Номер карты для переводов', '8600 0000 0000 0000', 'inputmode="numeric"')}
    ${inp('payment.card_holder', 'Владелец карты', 'Имя Фамилия')}
    ${inp('payment.note', 'Подсказка покупателю', 'Переведите сумму и прикрепите чек')}
    <button class="btn sm mt12" data-a="savesett" data-k="payment">Сохранить</button></div>`)}
  <div class="card mt12"><div class="b">Доставка</div>
    ${inp('delivery.bukhara_price', 'Курьер по Бухаре, сум (0 — бесплатно)', '0', 'inputmode="numeric"')}
    ${inp('delivery.bukhara_note', 'Текст про доставку по Бухаре')}
    ${inp('delivery.region_note', 'Текст про BTS')}
    <button class="btn sm mt12" data-a="savesett" data-k="delivery">Сохранить</button></div>
  <div class="card mt12"><div class="b">Магазин</div>
    ${inp('shop.name', 'Название', 'ZAREX')}${inp('shop.tagline', 'Подпись под логотипом', 'Activewear · Бухара')}
    ${inp('shop.support_username', 'Ник в Telegram для вопросов (без @)')}
    <button class="btn sm mt12" data-a="savesett" data-k="shop">Сохранить</button></div>
  ${ownerOnly(`<div class="card mt12"><div class="b">Уведомления о заказах</div>
    <div class="small muted mt8" style="line-height:1.4">Куда бот присылает новые заказы и чеки. <b>Оставьте пустым</b> — каждый сотрудник получает их лично от бота. Нужна общая группа (например, вы + заказчик + менеджер): создайте группу в Telegram, добавьте туда бота, напишите в группе /myid — бот ответит число, начинающееся с -100. Вставьте его сюда.</div>
    ${inp('notify.chat_id', 'ID группы', '-100…')}
    <button class="btn sm mt12" data-a="savesett" data-k="notify">Сохранить</button></div>`)}
  <div class="card mt12"><div class="b">Сотрудники</div>
    ${(A.settings.staff || []).map((m) => `<div class="row between mt8"><div><div class="b small">${esc(m.name)}</div><div class="tiny muted">${m.tg_id}${m.tg_id === S.data.me.tg_id ? ' · это вы' : ''}${owner ? '' : ' · ' + (m.role === 'owner' ? 'владелец' : 'менеджер')}</div></div>${owner ? `<div class="row" style="gap:8px">${m.tg_id === S.data.me.tg_id ? '<span class="tiny b">владелец</span>' : `<select class="inp" style="height:36px;width:auto;font-size:13px;padding:0 30px 0 10px" data-staffrole="${m.tg_id}"><option value="manager" ${m.role !== 'owner' ? 'selected' : ''}>менеджер</option><option value="owner" ${m.role === 'owner' ? 'selected' : ''}>владелец</option></select>`}<button class="switch${m.active ? ' on' : ''}" data-a="stafftoggle" data-id="${m.tg_id}"></button></div>` : ''}</div>`).join('')}
    ${owner ? `<div class="opt2 mt12"><input class="inp" placeholder="@ник или ID" data-f="staffNew.tg_id" value="${esc((A.staffNew || {}).tg_id || '')}"><input class="inp" placeholder="Имя" data-f="staffNew.name" value="${esc((A.staffNew || {}).name || '')}"></div>
      <select class="inp mt8" data-f="staffNew.role"><option value="manager" ${(A.staffNew || {}).role !== 'owner' ? 'selected' : ''}>Менеджер — заказы и товары</option><option value="owner" ${(A.staffNew || {}).role === 'owner' ? 'selected' : ''}>Владелец — всё, включая карту и сотрудников</option></select>
      <div class="tiny muted mt8" style="line-height:1.4">Впишите @ник сотрудника в Telegram. Важно: сначала он должен один раз открыть бота и нажать «Старт» — иначе бот его не знает. Если ника нет — ID из команды /myid. Менеджер видит заказы и товары. Владелец ещё меняет номер карты, группу уведомлений и сотрудников — давайте эту роль только тем, кому доверяете деньги магазина.</div>
      <button class="btn sm light mt8" data-a="addstaff">Добавить сотрудника</button>` : ''}</div>
  <div class="card mt12"><div class="row between"><div class="b">Категории</div><button class="small b" style="text-decoration:underline" data-a="catedit" data-id="">+ Новая</button></div>
    ${(A.settings.categories || []).map((c) => `<button class="row between mt8" style="width:100%;text-align:left" data-a="catedit" data-id="${c.id}"><span class="${c.active ? '' : 'muted'}">${esc(c.name)} <span class="tiny muted">· ${(c.sections || []).map((x) => SEC_RU[x]).join(', ')}</span></span><span class="tiny muted">изменить</span></button>`).join('')}</div>
  <div class="card mt12"><div class="row between"><div class="b">Размерные сетки</div><button class="small b" style="text-decoration:underline" data-a="chartedit" data-id="">+ Новая</button></div>
    ${(A.settings.size_charts || []).map((c) => `<button class="row between mt8" style="width:100%;text-align:left" data-a="chartedit" data-id="${c.id}"><span>${esc(c.name)}</span><span class="tiny muted">изменить</span></button>`).join('')}</div>`;
}

// ---------------------------------------------------------------- всплывающие окна
let sheetState = null;
function openSheet(kind, data) { sheetState = { kind, data }; drawSheet(); }
function closeSheet() { sheetState = null; $layer.innerHTML = ''; }
function drawSheet() {
  if (!sheetState) { $layer.innerHTML = ''; return; }
  const { kind, data } = sheetState;
  let body = '';
  if (kind === 'chart') {
    const c = data;
    body = `<div class="h2">${t('size_chart')}</div><div class="small muted mt8">${esc(c.name)}</div>
      <div style="overflow-x:auto" class="mt12"><table class="sc"><thead><tr>${c.columns.map((x) => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${(c.rows || []).map((r) => `<tr>${r.map((x, i) => `<td class="${i === 0 ? 'b' : ''}">${esc(i === 0 ? sizeLabel(x) : x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      ${c.note ? `<div class="small muted mt12">${esc(c.note)}</div>` : ''}`;
  } else if (kind === 'img') {
    body = `<img src="${esc(data.url)}" alt="" style="width:100%;border-radius:16px">`;
  } else if (kind === 'pin') {
    const { base, img } = data;
    body = `<div class="h2">Точка для «${esc(img.title || 'Деталь')}»</div><div class="small muted mt8">Нажмите на фото там, где видна эта деталь.</div>
      <div class="pinarea mt12" id="pinarea"><img src="${esc(base.url)}" alt="">${img.pin_x !== null && img.pin_x !== undefined ? `<span class="pin on" style="left:${img.pin_x}%;top:${img.pin_y}%">${esc(img.title || '•')}</span>` : ''}</div>
      <div class="opt2 mt12"><button class="btn sm light" data-a="pinclear">Убрать точку</button><button class="btn sm" data-a="sheetclose">Готово</button></div>`;
  } else if (kind === 'cat') {
    const c = data; const charts = S.admin.settings.size_charts || [];
    body = `<div class="h2">${c.id ? 'Категория' : 'Новая категория'}</div><div class="hint">Категория — тип вещи (Двойки, Лосины…). Покупатель видит её плиткой в разделе. «Разделы» — где показывать: Женщинам, Мужчинам, Детям. Размерная сетка подставится всем товарам категории.</div>
      <label class="field"><span>Название</span><input class="inp" data-f="sheet.name" value="${esc(c.name || '')}"></label>
      <label class="field"><span>Название на узбекском</span><input class="inp" data-f="sheet.name_uz" value="${esc(c.name_uz || '')}" placeholder="необязательно"></label>
      <div class="field"><span>Разделы</span><div class="chips">${['women', 'men', 'kids'].map((s) => `<button class="chip${(c.sections || []).includes(s) ? ' on' : ''}" data-a="catsec" data-v="${s}">${SEC_RU[s]}</button>`).join('')}</div></div>
      <label class="field"><span>Иконка</span><select class="inp" data-f="sheet.icon">${['set', 'top', 'tee', 'hoodie', 'pants', 'shorts', 'jacket'].map((k) => `<option value="${k}" ${c.icon === k ? 'selected' : ''}>${{ set: 'Двойка', top: 'Топ', tee: 'Футболка', hoodie: 'Худи', pants: 'Брюки', shorts: 'Шорты', jacket: 'Куртка' }[k]}</option>`).join('')}</select></label>
      <label class="field"><span>Размерная сетка (для всех товаров категории)</span><select class="inp" data-f="sheet.size_chart_id"><option value="">— без сетки —</option>${charts.map((x) => `<option value="${x.id}" ${c.size_chart_id === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
      <div class="opt2"><label class="field"><span>Порядок (меньше — выше)</span><input class="inp" data-f="sheet.sort" value="${esc(c.sort ?? 0)}" inputmode="numeric"></label>
        <div class="field"><span>Показывать</span><button class="switch${c.active !== false ? ' on' : ''}" data-a="catactive" style="margin-top:9px"></button></div></div>
      <button class="btn mt16" data-a="savecat">Сохранить</button>`;
  } else if (kind === 'chartedit') {
    const c = data;
    body = `<div class="h2">${c.id ? 'Размерная сетка' : 'Новая сетка'}</div>
      <div class="hint">Это таблица мерок, которую покупатель открывает в товаре по ссылке «Размерная сетка». Пишите любой текст: S, M, L или 44, 46, 48, или 5–6 лет; мерки — числом или диапазоном (88–92). Заголовки столбцов тоже меняются.</div>
      <label class="field"><span>Название сетки (видите только вы)</span><input class="inp" data-f="sheet.name" value="${esc(c.name || '')}" placeholder="Например: Лосины женские"></label>
      <div style="overflow-x:auto" class="mt12"><table class="sc"><thead><tr>${c.columns.map((x, j) => `<th><input data-f="sheet.columns.${j}" value="${esc(x)}"></th>`).join('')}<th></th></tr></thead>
      <tbody>${c.rows.map((r, i) => `<tr>${c.columns.map((_, j) => `<td><input data-f="sheet.rows.${i}.${j}" value="${esc(r[j] ?? '')}"></td>`).join('')}<td><button class="xbtn" data-a="chartrow-del" data-i="${i}">${icon('x', 2)}</button></td></tr>`).join('')}</tbody></table></div>
      <div class="chips mt12"><button class="chip" data-a="chartrow-add">+ строка</button><button class="chip" data-a="chartcol-add">+ столбец</button>${c.columns.length > 2 ? `<button class="chip" data-a="chartcol-del">− столбец</button>` : ''}</div>
      <label class="field"><span>Примечание под таблицей</span><input class="inp" data-f="sheet.note" value="${esc(c.note || '')}" placeholder="Если между размерами — берите больший"></label>
      <button class="btn mt16" data-a="savechart">Сохранить</button>`;
  }
  $layer.innerHTML = `<div class="sheet-bg" data-a="sheetbg"><div class="sheet"><div class="grab"></div>${body}</div></div>`;
  if (kind === 'pin') {
    const area = document.getElementById('pinarea');
    area.addEventListener('click', (ev) => {
      const r = area.getBoundingClientRect();
      data.img.pin_x = Math.round(((ev.clientX - r.left) / r.width) * 1000) / 10;
      data.img.pin_y = Math.round(((ev.clientY - r.top) / r.height) * 1000) / 10;
      haptic(); drawSheet();
    });
  }
}

// ---------------------------------------------------------------- фото: сжатие
function loadImage(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => res({ im, url });
    im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('BAD_IMAGE')); };
    im.src = url;
  });
}
function canvasBlob(cv, type, q) { return new Promise((res) => cv.toBlob(res, type, q)); }
function blobB64(b) { return new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.readAsDataURL(b); }); }
async function compress(file, maxSide, q, preferWebp) {
  const { im, url } = await loadImage(file);
  const k = Math.min(1, maxSide / Math.max(im.naturalWidth, im.naturalHeight));
  const cv = document.createElement('canvas');
  cv.width = Math.round(im.naturalWidth * k); cv.height = Math.round(im.naturalHeight * k);
  const cx = cv.getContext('2d');
  cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height);
  cx.drawImage(im, 0, 0, cv.width, cv.height);
  URL.revokeObjectURL(url);
  let blob = preferWebp ? await canvasBlob(cv, 'image/webp', q) : null;
  if (!blob || blob.type !== 'image/webp') blob = await canvasBlob(cv, 'image/jpeg', q);
  return { blob, mime: blob.type, b64: await blobB64(blob), url: URL.createObjectURL(blob) };
}
// mode 'files' — открыть файлы телефона (Android: менеджер файлов, iPhone: «Файлы»), иначе — галерея/камера
function pickFiles(multiple, mode) {
  return new Promise((res) => {
    $file.accept = mode === 'files' ? '.jpg,.jpeg,.png,.webp,.heic,.heif' : 'image/*';
    $file.multiple = !!multiple; $file.value = '';
    $file.onchange = () => res(Array.from($file.files || []));
    $file.click();
  });
}

// ---------------------------------------------------------------- действия
const setPath = (obj, path, val) => {
  const ks = path.split('.'); let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { if (o[ks[i]] === undefined) o[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; o = o[ks[i]]; }
  o[ks[ks.length - 1]] = val;
};

document.addEventListener('input', (ev) => {
  const el = ev.target.closest('[data-f]');
  if (!el) return;
  const f = el.dataset.f; const v = el.value;
  if (f.startsWith('edit.')) { setPath(S.admin, f, v); return; }
  if (f.startsWith('img.')) { const [, id, key] = f.split('.'); const im = S.admin.edit.images.find((x) => x.id === id); if (im) im[key] = v; if (key === 'kind') render(); return; }
  if (f.startsWith('sf.')) { setPath(S.admin, f, v); return; }
  if (f.startsWith('staffNew.')) { S.admin.staffNew = S.admin.staffNew || {}; S.admin.staffNew[f.split('.')[1]] = v; return; }
  if (f.startsWith('sheet.') && sheetState) { setPath(sheetState.data, f.slice(6), v); return; }
  if (f === 'admin.q') { S.admin.q = v; clearTimeout(S._qt); S._qt = setTimeout(() => { const pos = el.selectionStart; render().then(() => { const n = document.querySelector('[data-f="admin.q"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }); }, 250); return; }
  S.form[f] = v;
});
document.addEventListener('change', (ev) => {
  const el = ev.target.closest('select[data-f]');
  if (!el) return;
  const f = el.dataset.f;
  if (f === 'edit.product.category_id' && !S.admin.edit.product.size_chart_id) render();
});
document.addEventListener('change', (ev) => {
  const el = ev.target.closest('select[data-sort]');
  if (!el) return;
  S.sort = el.value; store.set('sort', S.sort); render();
});
document.addEventListener('change', async (ev) => {
  const el = ev.target.closest('select[data-staffrole]');
  if (!el) return;
  const m = (S.admin.settings.staff || []).find((x) => String(x.tg_id) === el.dataset.staffrole);
  if (!m) return;
  const role = el.value;
  if (role === 'owner' && !(await confirmBox(`Сделать «${m.name}» владельцем? Он сможет менять номер карты и сотрудников.`))) { el.value = m.role; return; }
  try { await api('admin_save_staff', { tg_id: m.tg_id, name: m.name, role, active: m.active }); S.admin.settingsStale = true; toast('Роль изменена'); render(); }
  catch (e) { el.value = m.role; toast(errText(e.message)); }
});

const A_ = {
  reload: async () => { $app.innerHTML = '<div class="loader"><div class="spin"></div></div>'; await boot(); },
  back: () => goBack(),
  lang: () => { LANG = LANG === 'ru' ? 'uz' : 'ru'; store.set('lang', LANG); document.documentElement.lang = LANG; render(); },
  section: (el) => { S.section = el.dataset.v; S.category = null; S.tag = null; store.set('section', S.section); haptic(); render(); },
  cat: (el) => { S.category = S.category === el.dataset.id ? null : el.dataset.id; haptic(); render(); },
  tag: (el) => { S.tag = el.dataset.v || null; haptic(); render(); },
  fav: (el, ev) => {
    if (ev) { ev.preventDefault(); ev.stopPropagation(); }
    const id = el.dataset.id;
    const on = !isFav(id);
    S.fav = on ? [...S.fav, id] : S.fav.filter((x) => x !== id);
    saveFav(); haptic(); toast(t(on ? 'fav_add' : 'fav_del')); render();
    if (!DEMO) api('fav_set', { product_id: id, on }).catch(() => {});
  },
  setlang: (el) => { LANG = el.dataset.v; store.set('lang', LANG); document.documentElement.lang = LANG; render(); },
  sharephone: async () => {
    const ph = await askContact();
    if (!ph) return;
    S.form.phone = ph; store.set('form', { ...store.get('form'), phone: ph }); haptic('ok'); toast(t('phone_shared')); render();
  },
  saveprofile: async () => {
    store.set('form', { ...(store.get('form') || {}), name: S.form.name, phone: S.form.phone });
    try { if (!DEMO) await api('save_profile', { name: S.form.name, phone: S.form.phone }); haptic('ok'); toast(t('saved')); } catch (e) { toast(errText(e.message)); }
  },
  favonly: () => { S.favOnly = !S.favOnly; haptic(); render(); },
  age: (el) => { S.kidsAge = S.kidsAge === el.dataset.v ? null : el.dataset.v; store.set('kidsAge', S.kidsAge); haptic(); render(); },
  slide: (el) => scrollToSlide(Number(el.dataset.i)),
  pin: (el) => { S.prod.detail = S.prod.detail === el.dataset.id ? null : el.dataset.id; haptic(); render(); },
  detail: (el) => {
    const p = findProduct(S.prod.id); const g = gallery(p);
    S.prod.detail = el.dataset.id; const i = g.all.findIndex((x) => x.id === el.dataset.id);
    S.prod.slide = i < 0 ? 0 : i; haptic(); render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  color: (el) => { S.prod.color = el.dataset.v; S.prod.size = null; haptic(); render(); },
  size: (el) => { S.prod.size = el.dataset.v; haptic(); render(); },
  needsize: () => { haptic('err'); toast(t('choose_size')); },
  chart: () => { const p = findProduct(S.prod.id); const c = p && chartFor(p); if (c) openSheet('chart', c); },
  add: (el) => {
    const f = findVariant(el.dataset.id); if (!f) return;
    const ex = S.cart.find((c) => c.variant_id === f.v.id);
    if (ex) ex.qty = Math.min(f.v.stock, ex.qty + 1); else S.cart.push({ variant_id: f.v.id, product_id: f.p.id, qty: 1 });
    saveCart(); haptic('ok'); toast(t('added')); render();
  },
  qty: (el) => {
    const c = S.cart.find((x) => x.variant_id === el.dataset.id); if (!c) return;
    const f = findVariant(c.variant_id); const max = f ? f.v.stock : 0;
    c.qty += Number(el.dataset.d);
    if (c.qty <= 0) S.cart = S.cart.filter((x) => x !== c);
    else if (c.qty > max) { c.qty = max; toast(t('only_left', max)); }
    saveCart(); haptic(); render();
  },
  rm: (el) => { S.cart = S.cart.filter((x) => x.variant_id !== el.dataset.id); saveCart(); render(); },
  dtype: (el) => { S.form.delivery_type = el.dataset.v; haptic(); render(); },
  copy: async () => {
    const num = String((S.data.payment || {}).card_number || '').replace(/\s/g, '');
    try { await navigator.clipboard.writeText(num); } catch { const ta = document.createElement('textarea'); ta.value = num; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    haptic('ok'); toast(t('copied'));
  },
  pickreceipt: async () => {
    const [f] = await pickFiles(false); if (!f) return;
    try { const r = await compress(f, 1600, 0.82, false); if (r.blob.size > 4_000_000) throw new Error('FILE_TOO_BIG'); S.receipt = { b64: r.b64, url: r.url }; render(); } catch (e) { toast(errText(e.message)); }
  },
  order: () => submitOrder(),
  orderreceipt: async (el) => {
    const [f] = await pickFiles(false); if (!f) return;
    toast(t('sending'));
    try {
      const r = await compress(f, 1600, 0.82, false);
      await api('upload_receipt', { order_id: el.dataset.id, image: r.b64 });
      haptic('ok'); toast(t('receipt_sent_ok')); S.orders = null; render();
    } catch (e) { haptic('err'); toast(errText(e.message)); }
  },
  // ---- админка
  afilter: (el) => { S.admin.status = el.dataset.v; S.admin.orders = null; render(); },
  setst: async (el) => {
    const st = el.dataset.v;
    if (st === 'cancelled' && !(await confirmBox('Отменить заказ? Товары вернутся на склад.'))) return;
    if (st === 'new' && !(await confirmBox('Вернуть заказ в «Ждёт оплату»? Покупатель получит сообщение, что чек не подошёл.'))) return;
    el.disabled = true;
    try { await api('admin_set_status', { id: el.dataset.id, status: st }); haptic('ok'); toast('Статус: ' + ST_ADMIN[st]); S.admin.orders = null; S.admin.products = null; loadAll().catch(() => {}); render(); }
    catch (e) { el.disabled = false; haptic('err'); toast(errText(e.message)); render(); }
  },
  openimg: (el) => openSheet('img', { url: el.dataset.url }),
  extlink: (el) => { const u = el.dataset.url; if (TG && TG.openLink && TG.initData) TG.openLink(u); else window.open(u, '_blank'); },
  tglink: (el, ev) => { if (TG && TG.openTelegramLink && TG.initData) { ev.preventDefault(); TG.openTelegramLink(el.dataset.url); } },
  asec: (el) => { S.admin.section = el.dataset.v; render(); },
  newprod: () => { S.admin.edit = null; go('#/admin/product/new'); },
  toggleprod: async (el) => {
    const p = S.admin.products.find((x) => x.id === el.dataset.id); if (!p) return;
    const e = editFrom(p); e.product.active = !p.active;
    el.classList.toggle('on');
    try { await api('admin_save_product', { product: e.product, variants: e.variants }); p.active = e.product.active; haptic(); toast(p.active ? 'Товар показан в магазине' : 'Товар скрыт'); loadAll().catch(() => {}); }
    catch (er) { el.classList.toggle('on'); toast(errText(er.message)); }
  },
  ptoggle: (el) => { const P = S.admin.edit.product; P[el.dataset.k] = !P[el.dataset.k]; render(); },
  psec: (el) => { const P = S.admin.edit.product; if (P.section !== el.dataset.v) { P.section = el.dataset.v; P.category_id = null; } render(); },
  ptag: (el) => { const P = S.admin.edit.product; P.tags = P.tags.includes(el.dataset.v) ? P.tags.filter((x) => x !== el.dataset.v) : P.tags.concat(el.dataset.v); render(); },
  vadd: (el) => { const E = S.admin.edit; const color = (E.variants[E.variants.length - 1] || {}).color || ''; E.variants.push({ size: el.dataset.v, color, stock: 0, active: true }); render(); },
  vall: () => { const E = S.admin.edit; const color = (E.variants[E.variants.length - 1] || {}).color || ''; const list = E.product.section === 'kids' ? KIDS_AGES : ADULT_SIZES.slice(1, 5); for (const s of list) if (!E.variants.some((v) => v.size === s && v.color === color)) E.variants.push({ size: s, color, stock: 0, active: true }); render(); },
  vdel: (el) => { S.admin.edit.variants.splice(Number(el.dataset.i), 1); render(); },
  saveprod: () => saveProduct(),
  delprod: async () => {
    const P = S.admin.edit.product;
    if (!(await confirmBox('Удалить товар со всеми фото? В старых заказах он останется по названию.'))) return;
    try { await api('admin_delete_product', { id: P.id }); toast('Товар удалён'); S.admin.products = null; S.admin.edit = null; loadAll().catch(() => {}); go('#/admin/products', true); }
    catch (e) { toast(errText(e.message)); }
  },
  addimg: async (el) => {
    // сначала выбор фото, потом (если товар новый) — черновик в базе, чтобы было куда сохранить
    const files = (await pickFiles(true, el && el.dataset.mode)).slice(0, 20); if (!files.length) return;
    if (!S.admin.edit.product.id) { const ok = await saveProduct(true, true); if (!ok) return; }
    const pid = S.admin.edit.product.id;
    S.admin.uploading = { done: 0, total: files.length }; render();
    let failed = 0;
    for (const f of files) {
      try {
        // 1) оригинал в полном качестве — напрямую в закрытое хранилище Supabase
        let original_path = null;
        try {
          const ext = ((f.name || '').split('.').pop() || 'jpg').toLowerCase();
          const u = await api('admin_original_url', { product_id: pid, ext });
          const put = await fetch(u.url, { method: 'PUT', headers: { 'content-type': f.type || 'image/jpeg', 'x-upsert': 'false' }, body: f });
          if (put.ok) original_path = u.path;
        } catch (e) { console.warn('original', e); }
        // 2) копии для витрины: большая и маленькая
        const full = await compress(f, 2000, 0.86, true);
        const thumb = await compress(f, 640, 0.8, true);
        const kinds = S.admin.edit.images.map((i) => i.kind);
        const kind = !kinds.includes('front') ? 'front' : !kinds.includes('back') ? 'back' : !kinds.includes('model') ? 'model' : 'other';
        const r = await api('admin_upload_image', { product_id: pid, kind, mime: full.mime, full: full.b64, thumb: thumb.b64, original_path });
        S.admin.edit.images.push(r.image);
      } catch (e) { failed++; console.error(e); }
      S.admin.uploading.done++; render();
    }
    S.admin.uploading = null;
    await saveProduct(true, true).catch(() => {});
    toast(failed ? `Загружено ${files.length - failed} из ${files.length}. Остальные попробуйте ещё раз.` : 'Фото загружены');
  },
  imup: (el) => moveImg(el.dataset.id, -1),
  imdown: (el) => moveImg(el.dataset.id, 1),
  imdel: async (el) => {
    if (!(await confirmBox('Удалить это фото?'))) return;
    try { await api('admin_delete_image', { id: el.dataset.id }); S.admin.edit.images = S.admin.edit.images.filter((x) => x.id !== el.dataset.id); render(); }
    catch (e) { toast(errText(e.message)); }
  },
  impin: (el) => {
    const E = S.admin.edit; const img = E.images.find((x) => x.id === el.dataset.id);
    const pseudo = { images: E.images };
    const base = pinBase(pseudo);
    if (!base || base.kind === 'detail') { toast('Сначала добавьте фото «На модели» или «Спереди»'); return; }
    openSheet('pin', { base, img });
  },
  pinclear: () => { if (sheetState) { sheetState.data.img.pin_x = null; sheetState.data.img.pin_y = null; drawSheet(); } },
  sheetclose: () => { closeSheet(); render(); },
  sheetbg: (el, ev) => { if (ev.target === el) { closeSheet(); render(); } },
  secttoggle: async (el) => {
    const cur = { ...((S.data && S.data.shop) || {}) }; // свежие настройки после каждого сохранения (loadAll)
    const off = new Set(String(cur.sections_off || '').split(',').filter(Boolean));
    const x = el.dataset.v;
    if (off.has(x)) off.delete(x); else off.add(x);
    if (off.size >= ALL_SECTIONS.length) { toast('Хотя бы один раздел должен быть открыт'); return; }
    try {
      await api('admin_save_settings', { key: 'shop', value: { ...cur, sections_off: [...off].join(',') } });
      haptic('ok'); toast(off.has(x) ? `Раздел «${SEC_RU[x]}» скрыт` : `Раздел «${SEC_RU[x]}» открыт`);
      S.admin.settingsStale = true; S.admin.sf = null; await loadAll(); render();
    } catch (e) { toast(errText(e.message)); }
  },
  shopopen: async () => {
    const cur = { ...((S.data && S.data.shop) || {}) }; // свежие настройки после каждого сохранения (loadAll)
    const closing = cur.closed !== '1';
    if (!(await confirmBox(closing ? 'Закрыть магазин для покупателей? Они увидят заставку «Скоро открытие».' : 'Открыть магазин для всех покупателей?'))) return;
    try {
      await api('admin_save_settings', { key: 'shop', value: { ...cur, closed: closing ? '1' : '' } });
      haptic('ok'); toast(closing ? 'Магазин закрыт для покупателей' : 'Магазин открыт 🎉');
      S.admin.settingsStale = true; S.admin.sf = null; await loadAll(); render();
    } catch (e) { toast(errText(e.message)); }
  },
  savesett: async (el) => {
    const k = el.dataset.k; const v = { ...S.admin.sf[k] };
    if (k === 'delivery') v.bukhara_price = Number(String(v.bukhara_price || 0).replace(/\D/g, '')) || 0;
    try { await api('admin_save_settings', { key: k, value: v }); haptic('ok'); toast('Сохранено'); S.admin.settingsStale = true; S.admin.sf = null; loadAll().then(render).catch(() => {}); }
    catch (e) { toast(errText(e.message)); }
  },
  stafftoggle: async (el) => {
    const m = S.admin.settings.staff.find((x) => String(x.tg_id) === el.dataset.id);
    if (!m) return;
    if (m.active && m.tg_id === S.data.me.tg_id && !(await confirmBox('Отключить доступ самому себе?'))) return;
    try { await api('admin_save_staff', { ...m, active: !m.active }); S.admin.settingsStale = true; render(); } catch (e) { toast(errText(e.message)); }
  },
  addstaff: async () => {
    const n = S.admin.staffNew || {};
    const who = String(n.tg_id || '').trim();
    const byId = /^\d{5,15}$/.test(who);
    const uname = who.replace(/^@/, '').replace(/^https?:\/\/t\.me\//, '');
    if (!byId && !/^[A-Za-z0-9_]{4,32}$/.test(uname)) { toast('Впишите @ник или Telegram ID сотрудника'); return; }
    if (n.role === 'owner' && !(await confirmBox('Сделать владельцем? Он сможет менять номер карты и сотрудников.'))) return;
    try { await api('admin_save_staff', { ...(byId ? { tg_id: Number(who) } : { username: uname }), name: n.name || 'Сотрудник', role: n.role === 'owner' ? 'owner' : 'manager', active: true }); S.admin.staffNew = {}; S.admin.settingsStale = true; toast('Сотрудник добавлен'); render(); }
    catch (e) { toast(errText(e.message)); }
  },
  catedit: (el) => {
    const c = (S.admin.settings.categories || []).find((x) => x.id === el.dataset.id);
    openSheet('cat', c ? JSON.parse(JSON.stringify(c)) : { name: '', name_uz: '', sections: ['women'], icon: 'tee', size_chart_id: null, sort: 0, active: true });
  },
  catsec: (el) => { const c = sheetState.data; const s = el.dataset.v; c.sections = c.sections.includes(s) ? c.sections.filter((x) => x !== s) : c.sections.concat(s); drawSheet(); },
  catactive: () => { sheetState.data.active = sheetState.data.active === false; drawSheet(); },
  savecat: async () => {
    const c = sheetState.data;
    try { await api('admin_save_category', { category: { ...c, sort: Number(c.sort) || 0 } }); toast('Сохранено'); closeSheet(); S.admin.settingsStale = true; S.admin.meta = null; loadAll().catch(() => {}); render(); }
    catch (e) { toast(errText(e.message) || e.message); }
  },
  chartedit: (el) => {
    const c = (S.admin.settings.size_charts || []).find((x) => x.id === el.dataset.id);
    openSheet('chartedit', c ? JSON.parse(JSON.stringify(c)) : { name: '', columns: ['Размер', 'Грудь, см', 'Талия, см'], rows: [['S', '', ''], ['M', '', ''], ['L', '', '']], note: '' });
  },
  'chartrow-add': () => { const c = sheetState.data; c.rows.push(c.columns.map(() => '')); drawSheet(); },
  'chartrow-del': (el) => { sheetState.data.rows.splice(Number(el.dataset.i), 1); drawSheet(); },
  'chartcol-add': () => { const c = sheetState.data; c.columns.push(''); c.rows.forEach((r) => r.push('')); drawSheet(); },
  'chartcol-del': () => { const c = sheetState.data; c.columns.pop(); c.rows.forEach((r) => r.pop()); drawSheet(); },
  savechart: async () => {
    try { await api('admin_save_size_chart', { chart: sheetState.data }); toast('Сохранено'); closeSheet(); S.admin.settingsStale = true; S.admin.meta = null; loadAll().catch(() => {}); render(); }
    catch (e) { toast(errText(e.message)); }
  },
};

function moveImg(id, d) {
  const E = S.admin.edit;
  const arr = E.images.slice().sort((a, b) => a.sort - b.sort);
  const i = arr.findIndex((x) => x.id === id); const j = i + d;
  if (j < 0 || j >= arr.length) return;
  [arr[i], arr[j]] = [arr[j], arr[i]];
  arr.forEach((x, k) => { x.sort = k; });
  E.images = arr; render();
}

async function saveProduct(silent, draft) {
  const A = S.admin; const E = A.edit; const P = E.product;
  const price = Number(String(P.price).replace(/\D/g, ''));
  // черновик (при добавлении фото в новый товар): можно без названия и цены, товар остаётся скрытым
  if (draft && !P.name.trim()) P.name = 'Новый товар';
  if (!draft && !P.name.trim()) { toast('Укажите название'); return false; }
  if (!draft && !price) { toast('Укажите цену'); return false; }
  if (draft && !price) P.active = false;
  const variants = E.variants.filter((v) => String(v.size).trim()).map((v) => ({ ...v, stock: Number(String(v.stock).replace(/\D/g, '')) || 0 }));
  A.saving = true; if (!silent) render();
  try {
    const old = String(P.old_price ?? '').replace(/\D/g, '');
    const r = await api('admin_save_product', { product: { ...P, price, old_price: old ? Number(old) : null }, variants });
    if (E.images.length) {
      const sorted = E.images.slice().sort((a, b) => a.sort - b.sort);
      await api('admin_update_images', { images: sorted.map((im, k) => ({ id: im.id, kind: im.kind, sort: k, title: im.title || '', description: im.description || '', pin_x: im.pin_x ?? null, pin_y: im.pin_y ?? null })) });
    }
    const p = r.product;
    A.saving = false;
    A.products = null; await loadAdminBasics();
    const fresh = A.products.find((x) => x.id === p.id) || p;
    A.edit = editFrom(fresh); A.edit._for = p.id;
    loadAll().catch(() => {});
    haptic('ok');
    if (!silent) toast(P.active ? 'Сохранено. Товар в магазине.' : 'Сохранено. Товар скрыт — включите «Показывать в магазине».');
    if (route().parts[2] === 'new') go(`#/admin/product/${p.id}`, true); else render();
    return true;
  } catch (e) {
    A.saving = false; haptic('err'); toast(errText(e.message)); render(); return false;
  }
}

document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-a]');
  if (!el) return;
  const fn = A_[el.dataset.a];
  if (!fn) return;
  if (el.tagName === 'A' && el.dataset.a !== 'tglink') ev.preventDefault();
  Promise.resolve(fn(el, ev)).catch((e) => { console.error(e); toast(errText(e.message)); });
});

// ---------------------------------------------------------------- запуск
async function boot() {
  loadCloudFav();
  try {
    if (TG) {
      TG.ready(); TG.expand();
      try { TG.setHeaderColor('#F1F1F2'); TG.setBackgroundColor('#F1F1F2'); } catch {}
      try { if (TG.disableVerticalSwipes) TG.disableVerticalSwipes(); } catch {}
      // На телефоне — во весь экран, без полоски сверху (Bot API 8.0+). Шапка магазина сама
      // опускается под кнопки Telegram через --safe-t в index.html. На компьютере оставляем окно.
      try {
        const mobile = ['ios', 'android'].includes(String(TG.platform || ''));
        if (mobile && TG.requestFullscreen && TG.isVersionAtLeast && TG.isVersionAtLeast('8.0') && !TG.isFullscreen) TG.requestFullscreen();
      } catch {}
      if (!boot.bound) { boot.bound = true; try { TG.BackButton.onClick(goBack); } catch {} }
    }
    document.documentElement.lang = LANG;
    if (DEMO && !window.ZAREX_DEMO) {
      await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'demo.js?v=3'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    }
    if (!DEMO && !(TG && TG.initData)) {
      $app.innerHTML = `<div class="empty" style="padding-top:30vh"><img src="img/logo.png" alt="" style="width:72px;height:72px;border-radius:50%;margin:0 auto 16px">${t('open_in_tg')}</div>`;
      return;
    }
    await loadAll();
    // ссылка на товар из бота: ?startapp=p_<id> или #/p/<id>
    const sp = (TG && TG.initDataUnsafe && TG.initDataUnsafe.start_param) || QS.get('startapp') || '';
    if (sp.startsWith('p_') && !location.hash) location.replace('#/p/' + sp.slice(2));
    await render(true);
  } catch (e) {
    console.error(e);
    $app.innerHTML = `<div class="empty" style="padding-top:25vh">${esc(errText(e.message))}<div class="mt16"><button class="btn light sm" data-a="reload">${t('retry')}</button></div></div>`;
  }
}
boot();
})();
