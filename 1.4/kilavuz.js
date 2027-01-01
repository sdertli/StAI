// Animasyonlu kılavuz. Sahneler gerçek öğelerden kurulur; video ya da dış kaynak yoktur.
// Eklenti, kişiye özel bilgileri adresin # bölümünde verir (sunucuya gitmez).

import { TR } from './metinler.js';

const params = new URLSearchParams(location.hash.slice(1));
const param = (name, fallback) => (params.has(name) ? params.get(name).trim().slice(0, 40) : fallback);

// Arayüz dili: eklentinin ya da ziyaretçinin seçtiği, yoksa tarayıcının dili (Türkçe değilse İngilizce)
const UI = ['en', 'tr'].includes(param('arayuz')) ? param('arayuz') : /^tr\b/i.test(navigator.language) ? 'tr' : 'en';
const t = (text, values = {}) =>
  (UI === 'tr' ? (TR[text] ?? text) : text).replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all);

// Diller kod olarak gelir ("de"); kullanıcının elle yazdığı ad olduğu gibi gösterilir.
function languageName(value) {
  if (!/^[a-z]{2,3}(-[A-Z][a-z]{3})?$/.test(value)) return value;
  return new Intl.DisplayNames([UI], { type: 'language' }).of(value);
}
const TARGET = param('dil', '') || UI;
const LANGUAGE = languageName(TARGET);
const CHROME_CODE = param('chrome', '') || TARGET;
const CHROME_LANGUAGE = languageName(CHROME_CODE);
const POPUP_KEYS = param('pencere', 'Alt+Q').split('+').filter(Boolean);
const QUICK_KEYS = param('hemen', 'Alt+W');
const OWN_MENU = param('menu', 'own') === 'own'; // eylemler ilk sağ tıkta mı, Chrome menüsündeki satırda mı?
const NEEDS_ACCESS = OWN_MENU && param('izin', '0') !== '1';

const $ = (id) => document.getElementById(id);
function h(tag, className = '', ...children) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.append(...children);
  return el;
}

// ---------------------------------------------------------------- sayfanın dili

document.documentElement.lang = UI;
function translate(node) {
  const text = node.data.trim();
  if (Object.hasOwn(TR, text)) node.data = t(text);
}
const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) translate(walker.currentNode);
document.querySelector('.player').setAttribute('aria-label', t('Animated walkthrough'));
$('ui-language').value = UI;
$('ui-language').addEventListener('change', () => {
  params.set('arayuz', $('ui-language').value);
  location.hash = params;
  location.reload();
});

// ---------------------------------------------------------------- örnek metinler

const LIGHT = {
  tr: 'Işık, boşlukta saniyede yaklaşık 300.000 kilometre yol alır.',
  en: 'Light travels about 300,000 kilometres every second through empty space.',
  de: 'Licht legt im leeren Raum etwa 300.000 Kilometer pro Sekunde zurück.',
  fr: 'La lumière parcourt environ 300 000 kilomètres par seconde dans le vide.',
  es: 'La luz recorre unos 300 000 kilómetros por segundo en el vacío.',
  it: 'La luce percorre circa 300.000 chilometri al secondo nel vuoto.',
  ru: 'Свет проходит в пустоте около 300 000 километров в секунду.',
  ar: 'يقطع الضوء نحو 300 ألف كيلومتر في الثانية في الفراغ.',
  ja: '光は真空中を毎秒約30万キロメートル進みます。',
  zh: '光在真空中每秒大约传播30万公里。',
  'zh-Hans': '光在真空中每秒大约传播30万公里。',
};

// Örnek yazı hedef dilden farklı olmalı: İngilizceye çeviriyorsa arayüze göre Türkçe ya da İspanyolca
const SOURCES = {
  tr: {
    title: 'Işık ne kadar hızlı?',
    rest: ' Bu hızla, sen bu cümleyi bitirmeden Dünya’nın çevresini defalarca dolaşabilirdi.',
    practice: 'Bir dili öğrenmenin en güzel yolu, zaten sevdiğin şeyleri okumaktır.',
  },
  en: {
    title: 'How fast is light?',
    rest: ' At that speed it could circle the Earth many times before you finish this sentence.',
    practice: 'The best way to learn a language is to read what you already love.',
  },
  es: {
    title: '¿Qué tan rápida es la luz?',
    rest: ' A esa velocidad podría dar muchas vueltas a la Tierra antes de que termines esta frase.',
    practice: 'La mejor manera de aprender un idioma es leer lo que ya te gusta.',
  },
};
const lang = TARGET !== 'en' ? 'en' : UI === 'tr' ? 'tr' : 'es';
const SOURCE = { ...SOURCES[lang], lang, sentence: LIGHT[lang] };
const ADDRESS = UI === 'tr' ? 'ornek.com' : 'example.com';
const ANSWER = Object.hasOwn(LIGHT, TARGET) ? LIGHT[TARGET] : null; // listede olmayan dilde yanıtın yerine boş satırlar çizilir

// ---------------------------------------------------------------- zaman

const stage = $('stage');
const STOPPED = Symbol('durduruldu');
let playId = 0;
let paused = false;
let instant = false; // hareket istemeyenlere sahnenin yalnızca son hali gösterilir
let elapsed = 0;

function wait(ms) {
  if (instant) return Promise.resolve();
  const id = playId;
  return new Promise((resolve, reject) => {
    let left = ms;
    let last = performance.now();
    const step = (now) => {
      if (id !== playId) return reject(STOPPED);
      const passed = Math.min(now - last, 100); // sekme arka plandayken süre işlemesin
      last = now;
      if (!paused) {
        left -= passed;
        elapsed += passed;
        paintProgress();
      }
      if (left <= 0) resolve();
      else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

// ---------------------------------------------------------------- imleç

const NS = 'http://www.w3.org/2000/svg';
let cursor;
let position;

function addCursor(x, y) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '24');
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', 'M2 1.500 L2 18 L6.300 14.200 L9.200 20.800 L12.300 19.500 L9.500 13 L15.200 12.600 Z');
  svg.append(path);
  cursor = h('div', 'cursor', h('i'), svg, h('span', 'button-tip', t('Right-click')));
  position = { x, y };
  cursor.style.transform = `translate(${x}px, ${y}px)`;
  stage.append(cursor);
}

function pointOn(target, [fx, fy] = [0.5, 0.5]) {
  const base = stage.getBoundingClientRect();
  const box = target instanceof DOMRect ? target : target.getBoundingClientRect();
  return { x: box.left - base.left + box.width * fx, y: box.top - base.top + box.height * fy };
}

async function moveTo(target, ms = 650, at, easing = 'cubic-bezier(.45,0,.2,1)') {
  const to = pointOn(target, at);
  const frames = [position, to].map(({ x, y }) => ({ transform: `translate(${x}px, ${y}px)` }));
  if (!instant) cursor.animate(frames, { duration: ms, easing });
  cursor.style.transform = frames[1].transform;
  position = to;
  await wait(ms);
}

async function click({ right = false } = {}) {
  const [ring, , tip] = cursor.children;
  if (!instant) {
    ring.animate([{ opacity: 1, transform: 'scale(.35)' }, { opacity: 0, transform: 'scale(1.2)' }], { duration: 420 });
  }
  if (right) tip.classList.add('on');
  await wait(right ? 520 : 240);
  if (right) wait(900).then(() => tip.classList.remove('on')).catch(() => {});
}

async function type(el, text, ms) {
  const letters = [...text];
  const steps = instant ? 1 : Math.max(1, Math.min(letters.length, Math.round(ms / 32)));
  for (let i = 1; i <= steps; i++) {
    el.textContent = letters.slice(0, Math.round((letters.length * i) / steps)).join('');
    await wait(ms / steps);
  }
}

// ---------------------------------------------------------------- sahne parçaları

// Bildirimin başındaki işaret, eklentideki gibi
function arrow() {
  const mark = h('b');
  mark.innerHTML = '<svg viewBox="0 0 16 14" width="16" height="14" aria-hidden="true"><path d="M1.5 7h12M8.5 1.5 14 7l-5.500 5.500" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return mark;
}

function browser(tabs, active, address) {
  const icon = h('img');
  icon.src = 'logo.svg';
  icon.alt = '';
  const view = h('div', 'view');
  stage.replaceChildren(
    h('div', 'tabs', ...tabs.map((name, i) => h('span', i === active ? 'tab active' : 'tab', name))),
    h('div', 'bar', h('span', 'address', address), icon),
    view,
  );
  return { view, icon };
}

function article(view, { selected = false } = {}) {
  const mark = h('span', 'mark', selected ? SOURCE.sentence : '');
  const rest = document.createTextNode(selected ? '' : SOURCE.sentence);
  const page = h('div', 'article', h('h3', '', SOURCE.title), h('p', '', mark, rest, SOURCE.rest));
  page.lang = SOURCE.lang;
  mark.hidden = !selected;
  view.append(page);
  return { mark, rest };
}

// Menü satırı: 'ad', '-' (ayraç) ya da '>ad' (alt menüsü olan satır)
function menu(items, { x, y }, className = '') {
  const el = h('div', `menu ${className}`);
  el.rows = {};
  for (const item of items) {
    const name = item.replace(/^>/, '');
    const row = item === '-' ? h('div', 'sep') : h('div', item === name ? '' : 'sub', name);
    el.rows[name] = row;
    el.append(row);
  }
  stage.append(el);
  if (cursor?.isConnected) stage.append(cursor); // imleç hep üstte
  el.style.left = `${Math.max(6, Math.min(x, stage.clientWidth - el.offsetWidth - 6))}px`;
  el.style.top = `${Math.max(6, Math.min(y, stage.clientHeight - el.offsetHeight - 6))}px`;
  return el;
}

function submenu(parent, row, items) {
  const { x, y } = pointOn(row, [1, 0]);
  return menu(items, { x: x + 2, y: y - 7 });
}

const highlight = (menuEl, name) => {
  for (const [key, row] of Object.entries(menuEl.rows)) row.classList.toggle('on', key === name);
};

const promptFor = (language) => [t('Translate the text below into {language}.', { language }), SOURCE.sentence];

// ---------------------------------------------------------------- sahneler

const CHROME_MENU = [t('Copy'), `>${t('Send to AI')}`, t('Print'), t('Inspect')];

// Seçimin üstünde sağ tıklar, açılan menüyü döndürür.
async function rightClick(mark, items) {
  const [line] = mark.getClientRects();
  await moveTo(line, 600, [Math.min(0.45, 190 / line.width), 0.55]);
  await click({ right: true });
  const opened = menu(items, { x: position.x + 4, y: position.y + 4 });
  await wait(700);
  return opened;
}

async function openMenuRow(context, items) {
  await moveTo(context.rows[t('Send to AI')], 550, [0.6, 0.5]);
  highlight(context, t('Send to AI'));
  await wait(200);
  const opened = submenu(context, context.rows[t('Send to AI')], items);
  await wait(500);
  return opened;
}

async function sceneAccess() {
  const { view } = browser([SOURCE.title], 0, ADDRESS);
  const { mark } = article(view, { selected: true });
  addCursor(stage.clientWidth * 0.62, 330);
  await wait(500);
  const context = await rightClick(mark, CHROME_MENU);
  const wanted = t('Show actions on the first right-click');
  const list = await openMenuRow(context, [t('Translate'), t('Summarize'), t('Explain simply'), '-', wanted, t('Edit actions')]);
  await moveTo(list.rows[wanted], 600, [0.5, 0.6]);
  highlight(list, wanted);
  await wait(600);
  await click();
  context.remove();
  list.remove();

  const allow = h('span', 'allow', t('Allow'));
  view.append(
    h(
      'div',
      'prompt',
      h('strong', '', t('Send to AI requests additional permissions')),
      h('span', '', t('Read and change all your data on all websites')),
      h('div', '', allow, h('span', '', t('Deny'))),
    ),
  );
  await wait(1300);
  await moveTo(allow, 700, [0.6, 0.6]);
  await click();
  allow.classList.add('done');
  await wait(900);
}

async function sceneSelect() {
  const { view } = browser([SOURCE.title], 0, ADDRESS);
  const { mark, rest } = article(view);
  const start = document.createRange();
  start.setStart(rest, 0);
  start.setEnd(rest, 1);
  addCursor(stage.clientWidth * 0.62, 330);
  await wait(500);
  await moveTo(start.getBoundingClientRect(), 800, [0, 0.6]);

  // Sürükleyerek seçme: fosforlu iz imlecin arkasından gelir
  const words = SOURCE.sentence.split(/(?<= )/);
  mark.hidden = false;
  for (let i = 1; i <= words.length; i++) {
    mark.textContent = words.slice(0, i).join('');
    rest.data = words.slice(i).join('');
    const line = [...mark.getClientRects()].at(-1);
    await moveTo(line, 130, [1, 0.6], 'linear');
  }
  await wait(450);
  const list = [t('Translate'), t('Summarize'), t('Explain simply'), '-', `>${t('Use another AI')}`, '-', t('Edit actions')];
  const actions = OWN_MENU
    ? await rightClick(mark, list.toSpliced(-1, 0, t('Copy')))
    : await openMenuRow(await rightClick(mark, CHROME_MENU), list);
  await moveTo(actions.rows[t('Translate')], 600, [0.4, 0.6]);
  highlight(actions, t('Translate'));
  await wait(500);
  await click();
  await wait(500);
}

async function sceneAnswer() {
  const { view } = browser([SOURCE.title, 'ChatGPT'], 1, 'chatgpt.com');
  const pillText = document.createTextNode(t('Typing into ChatGPT'));
  const pill = h('div', 'pill', arrow(), pillText);
  const talk = h('div', 'talk');
  const text = h('span', 'placeholder', t('Ask anything'));
  const send = h('span', 'send', '↑');
  view.append(h('div', 'chat', talk, h('div', 'composer', text, send)));
  await wait(900);

  view.append(pill);
  await wait(500);
  const [request, body] = promptFor(LANGUAGE);
  text.className = '';
  await type(text, `${request}\n\n${body}`, 900);
  send.classList.add('ready');
  await wait(900);

  talk.append(h('div', 'asked', h('div', '', request), h('div', '', body)));
  text.textContent = '';
  send.classList.remove('ready');
  pillText.data = t('Sent to ChatGPT');
  await wait(900);
  pill.remove();

  const answer = h('div', 'answer');
  answer.dir = 'auto';
  talk.append(answer);
  if (ANSWER) await type(answer, ANSWER, 1700);
  else {
    for (const width of ['92%', '78%']) {
      const bone = h('span', 'bone');
      bone.style.width = width;
      answer.append(bone);
      await wait(700);
    }
  }
  await wait(1200);
}

async function scenePopup() {
  const { view, icon } = browser([SOURCE.title], 0, ADDRESS);
  article(view, { selected: true });
  await wait(900);
  if (POPUP_KEYS.length) {
    const caps = POPUP_KEYS.map((key) => h('kbd', '', key));
    stage.append(h('div', 'keys', ...caps));
    await wait(600);
    for (const cap of caps) {
      cap.classList.add('down');
      await wait(260);
    }
  } else {
    addCursor(stage.clientWidth * 0.5, 300);
    await moveTo(icon, 800);
    await click();
  }

  const typed = h('span');
  const field = h('div', 'field', h('span', 'placeholder', t('Write your own prompt')));
  const actions = [t('Translate'), t('Summarize'), t('Explain simply'), t('Proofread')].map((name, i) => h('li', '', name, h('span', '', i + 1)));
  view.append(
    h(
      'div',
      'popup',
      h('div', 'target', 'ChatGPT'),
      h('div', 'picked', h('span', 'mark', SOURCE.sentence)),
      field,
      h('ol', '', ...actions),
    ),
  );
  if (cursor?.isConnected) stage.append(cursor);
  actions[0].classList.add('mark');
  await wait(1300);
  for (const cap of stage.querySelectorAll('.down')) cap.classList.remove('down');
  for (const i of [1, 2]) {
    actions[i - 1].classList.remove('mark');
    actions[i].classList.add('mark');
    await wait(450);
  }
  await wait(500);
  field.classList.add('focus');
  field.replaceChildren(typed, h('span', 'caret'));
  await type(typed, t('Explain this to a ten-year-old'), 1500);
  await wait(1200);
}

async function sceneMenus() {
  const { view } = browser([t('Send to AI settings')], 0, t('Send to AI settings, Actions'));
  const saved = h('span', 'ok', t('Saved'));
  const [main, sub] = [h('span', 'chosen', t('In main menu')), h('span', '', t('In submenu'))];
  view.append(
    h(
      'div',
      'settings',
      h('h3', '', t('Draft a reply')),
      h('div', 'set-row', h('span', '', t('Show on right-click'), saved), h('span', 'switch')),
      h('div', 'places', main, sub),
    ),
  );
  const spot = () => pointOn(main, [0, 1]);
  const at = { x: spot().x, y: spot().y + 26 };
  const tail = [`>${t('Use another AI')}`, '-', ...(OWN_MENU ? [t('Copy')] : []), t('Edit actions')];
  let list = menu([t('Translate'), t('Summarize'), t('Draft a reply'), '-', ...tail], at);
  highlight(list, t('Draft a reply'));
  addCursor(stage.clientWidth * 0.75, 300);
  await wait(1400);

  await moveTo(sub, 850);
  await click();
  main.className = '';
  sub.className = 'chosen';
  saved.classList.add('on');
  list.remove();
  list = menu([t('Translate'), t('Summarize'), '-', `>${t('More actions')}`, ...tail], at);
  await wait(1100);
  await moveTo(list.rows[t('More actions')], 700, [0.6, 0.5]);
  highlight(list, t('More actions'));
  await wait(200);
  const inner = submenu(list, list.rows[t('More actions')], [t('Draft a reply'), t('Fact check')]);
  await wait(400);
  await moveTo(inner.rows[t('Draft a reply')], 550, [0.5, 0.6]);
  highlight(inner, t('Draft a reply'));
  await wait(1500);
}

async function sceneLanguage() {
  const { view } = browser([t('Send to AI settings')], 0, t('Send to AI settings, Behavior'));
  const automatic = t("Chrome's language ({language})", { language: CHROME_LANGUAGE });
  const other = languageName(CHROME_CODE === 'de' ? 'fr' : 'de');
  const saved = h('span', 'ok', t('Saved'));
  const select = h('div', 'select', automatic);
  const written = h('b', '', CHROME_LANGUAGE);
  const [before, after] = t('Translate the text below into {language}.').split('{language}');
  view.append(
    h(
      'div',
      'settings',
      h('h3', '', t('Behavior')),
      h('div', 'set-row', h('span', '', t('Target language'), saved), select),
      h('div', 'written', h('small', '', t('This is what gets typed')), before, written, after),
    ),
  );
  addCursor(stage.clientWidth * 0.4, 380);
  await wait(1200);

  for (const [from, to] of [[automatic, other], [other, automatic]]) {
    await moveTo(select, 750, [0.7, 0.6]);
    await click();
    saved.classList.remove('on');
    const corner = pointOn(select, [0, 1]);
    const list = menu([...new Set([automatic, ...['en', 'tr', 'de', 'fr'].map(languageName)])], { x: corner.x, y: corner.y + 4 }, 'options');
    highlight(list, from);
    await wait(500);
    await moveTo(list.rows[to], 550, [0.5, 0.6]);
    highlight(list, to);
    await wait(350);
    await click();
    list.remove();
    select.textContent = to;
    written.textContent = to === automatic ? CHROME_LANGUAGE : to;
    saved.classList.add('on');
    await wait(1300);
  }
  await wait(400);
}

// ---------------------------------------------------------------- adımlar

const popupKeys = POPUP_KEYS.join('+');
const steps = [
  NEEDS_ACCESS && {
    title: t('Allow access once first'),
    text: t('To show the actions on the first right-click, the extension has to work on every site. Your text goes nowhere until you choose an action.'),
    play: sceneAccess,
    lasts: 9150,
  },
  {
    title: t('Select text, then right-click'),
    text: OWN_MENU
      ? t("Right-click on your selection and choose an action. Right-click again for Chrome's own menu.")
      : t('Select text on any page. In the right-click menu, say what you want from the Send to AI row.'),
    play: sceneSelect,
    lasts: OWN_MENU ? 7700 : 8900,
  },
  {
    title: t('Get the answer in a new tab'),
    text: t('The extension types your prompt and text into the box on the AI page and sends it. You choose which site to use.'),
    play: sceneAnswer,
    lasts: 7150,
  },
  {
    title: popupKeys ? t('Write your own prompt with {keys}', { keys: popupKeys }) : t('Write your own prompt from the icon'),
    text: [
      t('In the window that opens, choose an action with keys 1-9 or type the prompt you have in mind.'),
      QUICK_KEYS && t('{keys} sends with the default action without opening a window.', { keys: QUICK_KEYS }),
    ].filter(Boolean).join(' '),
    play: scenePopup,
    lasts: 7600,
  },
  {
    title: t('Arrange the menu your way'),
    text: OWN_MENU
      ? t('Actions in the main menu appear as soon as you right-click, the ones in the submenu sit one step further in. Remove what you do not need.')
      : t('Keep the actions you use most in the main menu and the rest in the submenu. Take off right-click what you do not need.'),
    play: sceneMenus,
    lasts: 7050,
  },
  {
    title: t('The target language comes from Chrome'),
    text: t(
      "At first the extension takes Chrome's language, which is {language} for you. Every setting you change is saved right away and confirmed next to it.",
      { language: CHROME_LANGUAGE },
    ),
    play: sceneLanguage,
    lasts: 9550,
  },
].filter(Boolean);

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let state = 'playing'; // playing | paused | ended

function paintProgress(done = Math.min(elapsed / steps[current].lasts, 0.99)) {
  steps[current].heading.style.setProperty('--done', done);
}

function paintControls() {
  $('toggle').textContent = { playing: t('Pause'), paused: t('Resume'), ended: t('Play') }[state];
}

function drawSteps() {
  $('steps').replaceChildren(
    ...steps.map((step, index) => {
      step.heading = h('span', 'title', step.title);
      step.button = h('button', '', step.heading);
      step.button.type = 'button';
      step.button.addEventListener('click', () => show(index));
      step.body = h('p', '', step.text);
      return h('li', '', step.button, step.body);
    }),
  );
}

async function show(index, { still = reduced.matches } = {}) {
  const id = ++playId;
  current = index;
  elapsed = 0;
  paused = false;
  instant = still;
  state = still ? 'ended' : 'playing';
  for (const [i, step] of steps.entries()) {
    step.body.hidden = i !== index;
    step.heading.style.setProperty('--done', 0);
    if (i === index) step.button.setAttribute('aria-current', 'step');
    else step.button.removeAttribute('aria-current');
  }
  stage.setAttribute('aria-label', `${steps[index].title}: ${steps[index].text}`);
  cursor = null;
  paintControls();
  try {
    await steps[index].play();
    if (id !== playId) return;
    document.body.dataset.lasted = Math.round(elapsed);
    paintProgress(1);
    if (still) return;
    await wait(1500);
  } catch (reason) {
    if (reason !== STOPPED) throw reason;
    return;
  }
  if (index + 1 < steps.length) show(index + 1);
  else {
    state = 'ended';
    paintControls();
  }
}

function setPaused(value) {
  paused = value;
  state = value ? 'paused' : 'playing';
  for (const animation of stage.getAnimations({ subtree: true })) {
    if (value) animation.pause();
    else animation.play();
  }
  paintControls();
}

$('toggle').addEventListener('click', () => {
  if (state === 'ended') show(current + 1 < steps.length ? current : 0, { still: false });
  else setPaused(state === 'playing');
});
$('replay').addEventListener('click', () => show(current, { still: false }));

// ---------------------------------------------------------------- ayarlar

// Web sayfası ayarları kendisi açamaz, eklentiden ister. Eklenti 1.4.1'den beri yanıt veriyor;
// yanıt yoksa (eski sürüm ya da eklenti kurulu değil) yolu düğmenin altında anlatırız.
const STORE_ID = 'cfphfehgjibgbjaocpeddpncjihadcpj';
const EXTENSION = /^[a-p]{32}$/.test(param('eklenti', '')) ? param('eklenti') : STORE_ID;

function askExtension() {
  const runtime = globalThis.chrome?.runtime;
  if (!runtime?.sendMessage) return Promise.resolve(false);
  return new Promise((resolve) => {
    setTimeout(resolve, 3000, false);
    runtime.sendMessage(EXTENSION, { type: 'openOptions' }, (opened) => resolve(!runtime.lastError && opened === true));
  });
}

$('open-options').addEventListener('click', async () => {
  const help = $('settings-help');
  if (await askExtension()) return help.replaceChildren();
  const steps = $('settings-steps').content.cloneNode(true);
  const texts = document.createTreeWalker(steps, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) translate(texts.currentNode);
  steps.querySelector('img').alt = t('Send to AI');
  help.replaceChildren(steps);
});

// ---------------------------------------------------------------- deneme

const practice = $('try-text');
practice.textContent = SOURCE.practice;
practice.lang = SOURCE.lang;

const selectedInPractice = () => {
  const selection = getSelection();
  return !selection.isCollapsed && practice.contains(selection.anchorNode) && selection.toString().trim().length > 1;
};
document.addEventListener('selectionchange', () => {
  $('try-hint').textContent = selectedInPractice()
    ? OWN_MENU
      ? t('Good. Now right-click on your selection and choose Translate. The answer will open in a new tab.')
      : t('Good. Now right-click on your selection.')
    : t('Select the sentence below with your mouse.');
});
// Eklenti kendi menüsünü açtığında bu olay sayfaya ulaşmaz; buraya yalnızca Chrome menüsü açılınca gelinir.
practice.addEventListener('contextmenu', () => {
  if (!selectedInPractice()) return;
  $('try-hint').textContent = OWN_MENU
    ? t("If Chrome's menu opened, go to Send to AI, choose Show actions on the first right-click and allow access.")
    : t('Choose Translate from the Send to AI row. The answer will open in a new tab.');
});

// ---------------------------------------------------------------- açılış

drawSteps();
show(0);
