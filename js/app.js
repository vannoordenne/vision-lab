/* ==========================================================
   VISION.LAB v4
   ========================================================== */

const LANG_KEY = 'vision_lang';

/* ---------- instellingen ---------- */
const FEATURES = [
  ['why','feat.why.name','feat.why.desc'],
  ['map','feat.map.name','feat.map.desc'],
  ['gal','feat.gal.name','feat.gal.desc'],
  ['thr','feat.thr.name','feat.thr.desc'],
  ['frz','feat.frz.name','feat.frz.desc'],
  ['upl','feat.upl.name','feat.upl.desc'],
  ['cmp','feat.cmp.name','feat.cmp.desc'],
  ['priv','feat.priv.name','feat.priv.desc'],
  ['hlp','feat.hlp.name','feat.hlp.desc'],
];
const DEFAULTS = { why:1, map:1, gal:1, thr:1, frz:1, upl:1, cmp:0, priv:1, hlp:1 };
const S = { ...DEFAULTS };

const q = new URLSearchParams(location.search);
if (q.has('f')) {
  for (const k in S) S[k] = 0;
  q.get('f').split('.').forEach(k => { if (k in S) S[k] = 1; });
}
const LOCKED = q.has('lock');

/** Dutch unless the visitor's browser says otherwise; the toggle always wins. */
function initialLang() {
  const fromUrl = q.get('lang');
  if (I18N[fromUrl]) return fromUrl;
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (I18N[stored]) return stored;
  } catch {}
  const nav = (navigator.languages || [navigator.language || 'nl']).join(',').toLowerCase();
  return nav.includes('nl') ? 'nl' : 'en';
}

let lang = initialLang();

/* ---------- i18n ---------- */
function tRaw(key) {
  const dict = I18N[lang] || I18N.nl;
  return dict[key] ?? I18N.nl[key] ?? key;
}

function t(key, vars) {
  const value = tRaw(key);
  if (typeof value !== 'string' || !vars) return value;
  return value.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m));
}

function applyLang() {
  document.documentElement.lang = lang;
  document.body.dataset.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.dataset.i18nTitle);
  });
  refreshClassChrome();
  renderDock();
  if (document.getElementById('ovPrivacy').classList.contains('open')) renderPrivacy();
  if (!flashTimer) statusEl.textContent = t(baseStatusKey);
}

function setLang(next) {
  lang = I18N[next] ? next : 'nl';
  try { localStorage.setItem(LANG_KEY, lang); } catch {}
  applyLang();
}

/* ---------- thema ---------- */
let theme = q.get('t') === 'light' ? 'light' : 'dark';
document.body.dataset.theme = theme;
document.getElementById('btnTheme').addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  document.body.dataset.theme = theme;
  if (document.getElementById('ovQR').classList.contains('open')) renderQR();
});
const N_COLORS = 6;
function cssVar(name) {
  return getComputedStyle(document.body).getPropertyValue(name).trim();
}

/* ---------- state ---------- */
let net = null;
const video = document.getElementById('webcam');
const statusEl = document.getElementById('status');
const classesEl = document.getElementById('classes');
const neighborsEl = document.getElementById('neighbors');
const verdictEl = document.getElementById('verdict');
const recDot = document.getElementById('recDot');
const freezeCanvas = document.getElementById('freezeCanvas');
const freezeCtx = freezeCanvas.getContext('2d');
const mapCanvas = document.getElementById('mapCanvas');
const mapCtx = mapCanvas.getContext('2d');
const btnCam = document.getElementById('btnCam');
const btnFreeze = document.getElementById('btnFreeze');
const frozenTag = document.getElementById('frozenTag');
const thrVal = document.getElementById('thrVal');
const shadowBars = document.getElementById('shadowBars');

const K = 10, SHOW_NEIGHBORS = 5, THUMB = 64, MODEL_SIZE = 224;

let classCounter = 0;
const classes = new Map();   // id -> {name, colorVar, els}
let samples = [];            // {id,classId,emb,thumb,up}
let sampleCounter = 0;
let recording = null;
let frozen = false;
let threshold = 0.70;
let shadow = null;
let pca = null;
let baseStatusKey = 'status.loading';

const thumbCanvas = document.createElement('canvas');
thumbCanvas.width = THUMB; thumbCanvas.height = THUMB;
const thumbCtx = thumbCanvas.getContext('2d');

const modelInputCanvas = document.createElement('canvas');
modelInputCanvas.width = MODEL_SIZE; modelInputCanvas.height = MODEL_SIZE;
const modelInputCtx = modelInputCanvas.getContext('2d');

/* ---------- vensterbeheer ---------- */
function setupWindows() {
  document.querySelectorAll('.win[data-win]').forEach(win => {
    const bar = win.querySelector('.win-bar');
    bar.querySelector('[data-act="close"]')?.addEventListener('click', e => {
      e.stopPropagation();
      win.classList.add('closed'); renderDock();
    });
    bar.querySelector('[data-act="collapse"]')?.addEventListener('click', e => {
      e.stopPropagation();
      win.classList.toggle('collapsed');
    });
  });
}
function setupModals() {
  document.querySelectorAll('.overlay .win.modal').forEach(win => {
    const ov = win.closest('.overlay');
    win.querySelector('.win-bar [data-act="close"]')?.addEventListener('click', e => {
      e.stopPropagation();
      ov.classList.remove('open');
    });
  });
}
function renderDock() {
  const dock = document.getElementById('dock');
  dock.innerHTML = '';
  document.querySelectorAll('.win[data-win].closed').forEach(win => {
    const f = win.dataset.feature;
    if (f && !S[f]) return; // via settings uitgezet: niet in dock
    const b = document.createElement('button');
    b.textContent = '▢ ' + t(win.dataset.title);
    b.addEventListener('click', () => { win.classList.remove('closed'); renderDock(); });
    dock.appendChild(b);
  });
}

/* ---------- vensters verslepen ---------- */
const cols = [document.getElementById('colL'), document.getElementById('colR')];
let dragEl = null;
const keyOf = el => el.dataset.win || el.id;

function setupDrag() {
  document.querySelectorAll('.layout .win[data-win]').forEach(win => {
    const bar = win.querySelector('.win-bar');
    bar.setAttribute('draggable', 'true');
    bar.addEventListener('dragstart', e => {
      if (e.target.closest('.ctrls')) { e.preventDefault(); return; }
      dragEl = win;
      win.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', keyOf(win)); // nodig voor Firefox
    });
    bar.addEventListener('dragend', () => {
      win.classList.remove('dragging');
      dragEl = null;
      saveLayout();
    });
  });
  cols.forEach(col => {
    col.addEventListener('dragover', e => {
      if (!dragEl) return;
      e.preventDefault();
      const wins = [...col.querySelectorAll(':scope > .win[data-win]')];
      const after = wins.find(ch =>
        ch !== dragEl && e.clientY < ch.getBoundingClientRect().top + ch.offsetHeight / 2);
      if (after) col.insertBefore(dragEl, after);
      else {
        const anchor = [...col.children].find(ch => !ch.dataset.win);
        if (anchor) col.insertBefore(dragEl, anchor);
        else col.appendChild(dragEl);
      }
    });
  });
}

function saveLayout() {
  const layout = cols.map(col =>
    [...col.querySelectorAll(':scope > .win[data-win]')].map(keyOf));
  localStorage.setItem('tm_layout', JSON.stringify(layout));
}
function restoreLayout() {
  try {
    const layout = JSON.parse(localStorage.getItem('tm_layout'));
    if (!layout) return;
    const all = new Map();
    document.querySelectorAll('.layout .win[data-win]').forEach(el => all.set(keyOf(el), el));
    layout.forEach((keys, i) => {
      const col = cols[i];
      const anchor = [...col.children].find(ch => !ch.dataset.win);
      keys.forEach(k => {
        const el = all.get(k);
        if (!el) return;
        if (anchor) col.insertBefore(el, anchor);
        else col.appendChild(el);
      });
    });
  } catch {}
}
function ensureCtlFirst() {
  const colR = cols[1];
  const ctl = document.querySelector('.win[data-win="ctl"]');
  if (!colR || !ctl) return;
  colR.insertBefore(ctl, colR.firstElementChild);
}

/* ---------- init ---------- */
async function init() {
  setupWindows();
  setupModals();
  setupDrag();
  setupHelp();
  restoreLayout();
  ensureCtlFirst();
  applySettings();
  if (LOCKED) {
    document.getElementById('btnSettings').style.display = 'none';
    document.getElementById('btnQR').style.display = 'none';
  }

  try { await tf.setBackend('webgl'); await tf.ready(); }
  catch { await tf.setBackend('cpu'); await tf.ready(); }

  statusEl.textContent = t('status.modelLoading');
  net = await mobilenet.load({ version: 2, alpha: 1.0 });

  statusEl.textContent = t('status.webcam');
  const ok = await startCam();
  baseStatusKey = ok ? 'status.ready' : 'status.noWebcam';
  statusEl.textContent = t(baseStatusKey);

  let loaded = false;
  if (q.has('model')) {
    try {
      statusEl.textContent = t('status.fetchModel');
      const res = await fetch(q.get('model'));
      importPayload(await res.json());
      loaded = true;
      baseStatusKey = 'status.modelLoaded';
      statusEl.textContent = t(baseStatusKey);
    } catch { flash('flash.modelUrlFail'); }
  }
  if (!loaded) {
    try {
      const saved = localStorage.getItem('tm_state');
      if (saved) { importPayload(JSON.parse(saved)); loaded = true; }
    } catch {}
  }
  if (!loaded) { addClass(); addClass(); }

  if (q.has('help') && S.hlp) openModal('ovHelp');

  predictLoop();
}

/* ---------- settings & modals ---------- */
function applySettings() {
  document.querySelectorAll('[data-feature]').forEach(el => {
    if (S[el.dataset.feature]) {
      el.style.removeProperty('display');
    } else {
      el.style.display = 'none';
    }
  });
  renderDock();
}
function buildSettingsUI() {
  const list = document.getElementById('settingsList');
  list.innerHTML = '';
  for (const [key, nameKey, descKey] of FEATURES) {
    const row = document.createElement('label');
    row.className = 'setting-row';
    row.innerHTML = `<input type="checkbox" ${S[key] ? 'checked' : ''}>
      <span class="lbl"><b></b><span></span></span>`;
    const [nameEl, descEl] = row.querySelectorAll('.lbl b, .lbl span');
    nameEl.textContent = t(nameKey);
    descEl.textContent = t(descKey);
    row.querySelector('input').addEventListener('change', e => {
      S[key] = e.target.checked ? 1 : 0;
      applySettings();
      if (key === 'hlp' && !S.hlp) document.getElementById('ovHelp').classList.remove('open');
      if (document.getElementById('ovQR').classList.contains('open')) renderQR();
    });
    list.appendChild(row);
  }
}
function openModal(id) { document.getElementById(id).classList.add('open'); }
function setupHelp() {
  document.querySelectorAll('#ovHelp .help-panel').forEach(panel => {
    const bar = panel.querySelector('.panel-bar');
    const chev = panel.querySelector('.chev');
    bar.addEventListener('click', () => {
      panel.classList.toggle('collapsed');
      chev.textContent = panel.classList.contains('collapsed') ? '▶' : '▼';
    });
  });
}
document.querySelectorAll('.overlay').forEach(ov => {
  ov.addEventListener('click', e => {
    if (e.target === ov) ov.classList.remove('open');
  });
});
document.getElementById('btnSettings').addEventListener('click', () => { buildSettingsUI(); openModal('ovSettings'); });
document.getElementById('btnHelp').addEventListener('click', () => openModal('ovHelp'));
document.getElementById('btnPreset').addEventListener('click', loadPreset);
document.getElementById('btnPrivacy').addEventListener('click', () => { renderPrivacy(); openModal('ovPrivacy'); });
document.getElementById('btnLicenses').addEventListener('click', () => openModal('ovLicenses'));

/* ---------- QR ---------- */
function buildShareUrl() {
  const u = new URL(location.origin + location.pathname);
  const on = Object.keys(S).filter(k => S[k]);
  u.searchParams.set('f', on.join('.'));
  if (theme === 'light') u.searchParams.set('t', 'light');
  if (lang === 'en') u.searchParams.set('lang', 'en');
  if (document.getElementById('qrLock').checked) u.searchParams.set('lock', '1');
  return u.toString();
}
async function renderQR() {
  const url = buildShareUrl();
  const canvas = document.getElementById('qrCanvas');
  if (typeof QRCode === 'undefined') {
    document.getElementById('qrUrl').textContent = url + t('qr.libMissing');
    return;
  }
  await QRCode.toCanvas(canvas, url, {
    width: 230,
    margin: 1,
    color: {
      dark: theme === 'dark' ? '#eceae3' : '#141414',
      light: theme === 'dark' ? '#121212' : '#ffffff'
    }
  });
  document.getElementById('qrUrl').textContent = url;
}
document.getElementById('btnQR').addEventListener('click', async () => { await renderQR(); openModal('ovQR'); });
document.getElementById('qrLock').addEventListener('change', renderQR);
document.getElementById('btnCopyUrl').addEventListener('click', () => {
  navigator.clipboard.writeText(buildShareUrl()).then(() => flash('flash.urlCopied'));
});

/* ---------- embeddings ---------- */
function inputSource() { return frozen ? freezeCanvas : video; }

function sourceDimensions(source) {
  if (source.videoWidth) return { w: source.videoWidth, h: source.videoHeight };
  if (source.naturalWidth) return { w: source.naturalWidth, h: source.naturalHeight };
  return { w: source.width, h: source.height };
}

function prepareModelInput(source, width, height) {
  const size = Math.min(width, height);
  const sx = (width - size) / 2;
  const sy = (height - size) / 2;
  modelInputCtx.drawImage(source, sx, sy, size, size, 0, 0, MODEL_SIZE, MODEL_SIZE);
  return modelInputCanvas;
}

function l2Normalize(arr) {
  const out = new Float32Array(arr.length);
  let sum = 0;
  for (let i = 0; i < arr.length; i++) sum += arr[i] * arr[i];
  const norm = Math.sqrt(sum);
  if (norm === 0) return out;
  for (let i = 0; i < arr.length; i++) out[i] = arr[i] / norm;
  return out;
}

async function embedFromCanvas(canvas) {
  const emb = tf.tidy(() => {
    const a = net.infer(canvas, true).squeeze();
    return a.div(a.norm());
  });
  const data = await emb.data();
  emb.dispose();
  return new Float32Array(data);
}

async function embedFrom(source) {
  const { w, h } = sourceDimensions(source);
  prepareModelInput(source, w, h);
  return embedFromCanvas(modelInputCanvas);
}

function thumbFromPreparedCanvas() {
  thumbCtx.drawImage(modelInputCanvas, 0, 0, THUMB, THUMB);
  return thumbCanvas.toDataURL('image/jpeg', 0.6);
}

async function extractSampleData(source) {
  const { w, h } = sourceDimensions(source);
  prepareModelInput(source, w, h);
  return {
    emb: await embedFromCanvas(modelInputCanvas),
    thumb: thumbFromPreparedCanvas()
  };
}

function dot(a, b) { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }

/* ---------- KNN ---------- */
function predictOn(emb, sampleList) {
  if (!sampleList.length) return null;
  const scored = sampleList.map(s => ({ sample: s, sim: dot(emb, s.emb) }));
  scored.sort((a, b) => b.sim - a.sim);
  const top = scored.slice(0, Math.min(K, scored.length));
  const votes = new Map(); let total = 0;
  for (const { sample, sim } of top) {
    const w = Math.max(sim, 0);
    votes.set(sample.classId, (votes.get(sample.classId) || 0) + w);
    total += w;
  }
  const confidences = new Map();
  for (const [cid, w] of votes) confidences.set(cid, total > 0 ? w/total : 0);
  return { confidences, neighbors: scored.slice(0, SHOW_NEIGHBORS), topSim: scored[0].sim };
}

function defaultClassName() {
  return t('class.default', { n: classCounter });
}

function refreshClassChrome() {
  for (const [id, c] of classes) {
    c.els.card.querySelector('.record').textContent = t('class.record');
    c.els.card.querySelector('.btn-clear').textContent = t('class.clear');
    c.els.card.querySelectorAll('.gallery img').forEach(img => {
      img.title = t('class.removeThumb');
    });
    updateCount(id);
  }
  btnCam.textContent = camOn ? t('cam.off') : t('cam.on');
  btnFreeze.textContent = frozen ? t('cam.live') : t('cam.freeze');
  const empty = shadowBars.querySelector('[data-i18n="cmp.empty"]');
  if (empty) empty.textContent = t('cmp.empty');
  if (document.getElementById('ovSettings').classList.contains('open')) buildSettingsUI();
}

/* ---------- klassen ---------- */
function addClass(name, forcedId) {
  classCounter++;
  const id = forcedId || ('class-' + classCounter);
  const colorVar = '--c' + ((classCounter - 1) % N_COLORS + 1);
  const displayName = name || defaultClassName();

  const card = document.createElement('div');
  card.className = 'class-card';
  card.style.setProperty('--cc', `var(${colorVar})`);
  card.innerHTML = `
    <div class="class-head">
      <span class="color-dot"></span>
      <input type="text" value="${displayName}">
      <span class="sample-count"></span>
    </div>
    <div class="bar-track"><div class="bar-fill"></div><div class="bar-pct">–</div></div>
    <div class="class-actions">
      <button class="record"></button>
      <button class="btn-clear"></button>
      <button class="btn-del">✕</button>
    </div>
    <div class="gallery" data-feature="gal"></div>`;
  classesEl.appendChild(card);

  const els = {
    card,
    nameInput: card.querySelector('input'),
    count: card.querySelector('.sample-count'),
    fill: card.querySelector('.bar-fill'),
    pct: card.querySelector('.bar-pct'),
    gallery: card.querySelector('.gallery')
  };
  classes.set(id, { name: displayName, colorVar, els });
  if (!S.gal) els.gallery.style.display = 'none';
  els.count.textContent = t('class.samples', { n: 0 });
  card.querySelector('.record').textContent = t('class.record');
  card.querySelector('.btn-clear').textContent = t('class.clear');

  els.nameInput.addEventListener('input', () => {
    classes.get(id).name = els.nameInput.value; saveSoon();
  });

  const recBtn = card.querySelector('.record');
  const start = e => { e.preventDefault(); startRecording(id); };
  recBtn.addEventListener('mousedown', start);
  recBtn.addEventListener('touchstart', start, { passive: false });
  card.querySelector('.btn-clear').addEventListener('click', () => { clearClass(id); saveSoon(); });
  card.querySelector('.btn-del').addEventListener('click', () => { deleteClass(id); saveSoon(); });

  card.addEventListener('dragover', e => {
    if (!S.upl) return;
    e.preventDefault(); card.classList.add('dragover');
  });
  card.addEventListener('dragleave', () => card.classList.remove('dragover'));
  card.addEventListener('drop', async e => {
    if (!S.upl) return;
    e.preventDefault(); card.classList.remove('dragover');
    for (const file of e.dataTransfer.files) {
      if (!file.type.startsWith('image/')) continue;
      await addImageSample(id, file);
    }
    saveSoon();
  });
  return id;
}
window.addEventListener('mouseup', stopRecording);
window.addEventListener('touchend', stopRecording);

function appendSample(classId, emb, thumb, up) {
  sampleCounter++;
  const sample = { id: 's' + sampleCounter, classId, emb, thumb, up };
  samples.push(sample);
  addSampleToGallery(sample);
  updateCount(classId);
  schedulePCA();
}

async function addImageSample(classId, file) {
  const img = new Image();
  img.src = URL.createObjectURL(file);
  await new Promise(r => img.onload = r);
  const { emb, thumb } = await extractSampleData(img);
  URL.revokeObjectURL(img.src);
  appendSample(classId, emb, thumb, true);
}

function updateCount(classId) {
  const c = classes.get(classId); if (!c) return;
  const n = samples.filter(s => s.classId === classId).length;
  c.els.count.textContent = t('class.samples', { n });
  if (!n) { c.els.fill.style.width = '0%'; c.els.pct.textContent = '–'; }
}
function addSampleToGallery(sample) {
  const c = classes.get(sample.classId); if (!c) return;
  const img = document.createElement('img');
  img.src = sample.thumb;
  if (sample.up) img.classList.add('noflip');
  img.title = t('class.removeThumb');
  img.dataset.sampleId = sample.id;
  img.addEventListener('click', () => { removeSample(sample.id); saveSoon(); });
  c.els.gallery.appendChild(img);
}
function removeSample(sampleId) {
  const idx = samples.findIndex(s => s.id === sampleId);
  if (idx === -1) return;
  const s = samples.splice(idx, 1)[0];
  const c = classes.get(s.classId);
  if (c) c.els.gallery.querySelector(`img[data-sample-id="${sampleId}"]`)?.remove();
  updateCount(s.classId);
  schedulePCA();
}
function clearClass(id) {
  samples = samples.filter(s => s.classId !== id);
  const c = classes.get(id);
  c.els.gallery.innerHTML = '';
  updateCount(id);
  schedulePCA();
}
function deleteClass(id) {
  clearClass(id);
  classes.get(id).els.card.remove();
  classes.delete(id);
}

/* ---------- opnemen ---------- */
function startRecording(id) {
  if (!camOn && !frozen) { flash('flash.cameraOffBlock'); return; }
  recording = id; recDot.classList.add('on'); captureLoop();
}
function stopRecording() { recording = null; recDot.classList.remove('on'); }

async function captureLoop() {
  while (recording) {
    const classId = recording;
    if (!classes.has(classId)) break;
    const { emb, thumb } = await extractSampleData(inputSource());
    appendSample(classId, emb, thumb, false);
    await new Promise(r => setTimeout(r, 100));
  }
  saveSoon();
}

/* ---------- demo-set ---------- */
async function loadDemoSet() {
  if (samples.length && !confirm(t('demo.confirm'))) return;
  resetAll(false);
  flash('flash.demoGenerating');

  const idA = addClass(t('demo.classA'));
  const idB = addClass(t('demo.classB'));

  const c = document.createElement('canvas');
  c.width = c.height = MODEL_SIZE;
  const x = c.getContext('2d');
  const rnd = (a, b) => a + Math.random() * (b - a);

  // RONDJES: donkere cirkels op LICHTE achtergrond
  for (let i = 0; i < 12; i++) {
    x.fillStyle = `hsl(${rnd(35,50)}, ${rnd(10,25)}%, ${rnd(78,92)}%)`;
    x.fillRect(0, 0, MODEL_SIZE, MODEL_SIZE);
    const n = 1 + Math.floor(rnd(0, 3));
    for (let j = 0; j < n; j++) {
      x.fillStyle = `hsl(0, 0%, ${rnd(5,30)}%)`;
      x.beginPath();
      x.arc(rnd(45, 179), rnd(45, 179), rnd(20, 48), 0, Math.PI * 2);
      x.fill();
    }
    await addCanvasSample(idA, c);
  }
  // BLOKJES: lichte vierkanten op DONKERE achtergrond (bewuste confound!)
  for (let i = 0; i < 12; i++) {
    x.fillStyle = `hsl(${rnd(210,240)}, ${rnd(5,15)}%, ${rnd(8,20)}%)`;
    x.fillRect(0, 0, MODEL_SIZE, MODEL_SIZE);
    const n = 1 + Math.floor(rnd(0, 3));
    for (let j = 0; j < n; j++) {
      const s = rnd(35, 75);
      x.fillStyle = `hsl(0, 0%, ${rnd(72,95)}%)`;
      x.fillRect(rnd(20, MODEL_SIZE - 85), rnd(20, MODEL_SIZE - 85), s, s);
    }
    await addCanvasSample(idB, c);
  }

  saveSoon();
  flash('flash.demoLoaded');
}
async function addCanvasSample(classId, canvas) {
  const { emb, thumb } = await extractSampleData(canvas);
  appendSample(classId, emb, thumb, true);
}
document.getElementById('btnDemo').addEventListener('click', loadDemoSet);

/* ---------- camera aan/uit ---------- */
let camStream = null, camOn = false;

async function startCam() {
  try {
    camStream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480, facingMode: 'user' }, audio: false
    });
    video.srcObject = camStream;
    await new Promise(res => video.onloadedmetadata = res);
    camOn = true;
    btnCam.textContent = t('cam.off');
    return true;
  } catch { camOn = false; return false; }
}
function stopCam() {
  camStream?.getTracks().forEach(t => t.stop());
  video.srcObject = null;
  camStream = null; camOn = false;
  btnCam.textContent = t('cam.on');
}
btnCam.addEventListener('click', () => {
  if (camOn) { stopCam(); flash('flash.cameraOff'); }
  else { statusEl.textContent = t('status.webcam'); startCam().then(ok => {
    if (ok) { baseStatusKey = 'status.ready'; flash('flash.cameraOn'); }
    else { baseStatusKey = 'status.noWebcam'; flash('flash.noWebcam'); }
  }); }
});

/* ---------- freeze ---------- */
btnFreeze.addEventListener('click', () => {
  if (!frozen && !camOn) { flash('flash.cameraOffBlock'); return; }
  frozen = !frozen;
  if (frozen) {
    freezeCtx.drawImage(video, 0, 0, freezeCanvas.width, freezeCanvas.height);
    freezeCanvas.style.display = 'block';
    frozenTag.style.display = 'block';
    btnFreeze.textContent = t('cam.live');
  } else {
    freezeCanvas.style.display = 'none';
    frozenTag.style.display = 'none';
    btnFreeze.textContent = t('cam.freeze');
  }
});

/* ---------- drempel ---------- */
const thrSlider = document.getElementById('thrSlider');
thrSlider.addEventListener('input', () => {
  threshold = parseFloat(thrSlider.value);
  thrVal.textContent = Math.round(threshold * 100) + '%';
});

/* ---------- PCA + kaart ---------- */
let pcaTimer = null;
function schedulePCA() { clearTimeout(pcaTimer); pcaTimer = setTimeout(computePCA, 400); }

function computePCA() {
  if (samples.length < 3) { pca = null; return; }
  const d = samples[0].emb.length, n = samples.length;
  const mean = new Float32Array(d);
  for (const s of samples) for (let i = 0; i < d; i++) mean[i] += s.emb[i];
  for (let i = 0; i < d; i++) mean[i] /= n;

  const powerIter = (ortho) => {
    let v = new Float32Array(d);
    for (let i = 0; i < d; i++) v[i] = Math.random() - .5;
    for (let it = 0; it < 25; it++) {
      const w = new Float32Array(d);
      for (const s of samples) {
        let c = 0;
        for (let i = 0; i < d; i++) c += (s.emb[i]-mean[i]) * v[i];
        for (let i = 0; i < d; i++) w[i] += c * (s.emb[i]-mean[i]);
      }
      if (ortho) {
        let p = 0;
        for (let i = 0; i < d; i++) p += w[i]*ortho[i];
        for (let i = 0; i < d; i++) w[i] -= p*ortho[i];
      }
      let norm = Math.sqrt(w.reduce((a,x)=>a+x*x, 0)) || 1;
      for (let i = 0; i < d; i++) v[i] = w[i]/norm;
    }
    return v;
  };
  const v1 = powerIter(null);
  const v2 = powerIter(v1);

  const project = emb => {
    let x = 0, y = 0;
    for (let i = 0; i < d; i++) { const c = emb[i]-mean[i]; x += c*v1[i]; y += c*v2[i]; }
    return { x, y };
  };
  const proj = samples.map(s => ({ ...project(s.emb), classId: s.classId }));
  let minX=1e9, maxX=-1e9, minY=1e9, maxY=-1e9;
  for (const p of proj) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  }
  pca = { project, proj, bounds: { minX, maxX, minY, maxY } };
}

function drawMap(liveEmb) {
  const W = mapCanvas.width, H = mapCanvas.height, P = 24;
  mapCtx.clearRect(0, 0, W, H);
  const inkCol = cssVar('--ink'), mutedCol = cssVar('--muted'), cardCol = cssVar('--card');
  if (!pca) {
    mapCtx.fillStyle = mutedCol;
    mapCtx.font = '11px monospace';
    mapCtx.fillText(t('map.needSamples'), 14, H/2);
    return;
  }
  const b = pca.bounds;
  const sx = x => P + (x - b.minX) / ((b.maxX - b.minX) || 1) * (W - 2*P);
  const sy = y => P + (y - b.minY) / ((b.maxY - b.minY) || 1) * (H - 2*P);

  for (const p of pca.proj) {
    const c = classes.get(p.classId);
    mapCtx.fillStyle = c ? cssVar(c.colorVar) : mutedCol;
    mapCtx.fillRect(sx(p.x)-3, sy(p.y)-3, 6, 6);
  }
  if (liveEmb) {
    const lp = pca.project(liveEmb);
    const x = Math.max(P, Math.min(W-P, sx(lp.x)));
    const y = Math.max(P, Math.min(H-P, sy(lp.y)));
    mapCtx.beginPath();
    mapCtx.arc(x, y, 8, 0, Math.PI*2);
    mapCtx.fillStyle = cardCol;
    mapCtx.fill();
    mapCtx.lineWidth = 3;
    mapCtx.strokeStyle = inkCol;
    mapCtx.stroke();
  }
}

/* ---------- predictie-loop ---------- */
async function predictLoop() {
  while (true) {
    const camReady = (camOn && video.videoWidth > 0) || frozen;
    if (samples.length > 0 && !recording && camReady) {
      const emb = await embedFrom(inputSource());
      const result = predictOn(emb, samples);

      if (result) {
        const unknown = S.thr && result.topSim < threshold;
        let winner = null, best = -1;
        for (const [id, c] of classes) {
          const conf = result.confidences.get(id) ?? 0;
          c.els.fill.style.width = (conf*100).toFixed(0) + '%';
          c.els.pct.textContent = (conf*100).toFixed(0) + '%';
          c.els.card.classList.remove('winner');
          if (conf > best) { best = conf; winner = { c, conf }; }
        }
        if (unknown) {
          verdictEl.textContent = t('verdict.noIdea');
          verdictEl.style.color = 'var(--muted)';
        } else if (winner && best > 0) {
          winner.c.els.card.classList.add('winner');
          verdictEl.textContent = winner.c.name + ' · ' + (winner.conf*100).toFixed(0) + '%';
          verdictEl.style.color = `var(${winner.c.colorVar})`;
        }
        if (S.why) renderNeighbors(result.neighbors);
        if (S.map) drawMap(emb);
        if (S.cmp && shadow) renderShadow(emb);
      }
    } else if (S.map) {
      drawMap(null);
    }
    await new Promise(r => setTimeout(r, 130));
  }
}

function renderNeighbors(neighbors) {
  while (neighborsEl.children.length < neighbors.length) {
    const div = document.createElement('div');
    div.className = 'neighbor';
    div.innerHTML = `<img><div class="sim"></div><div class="cls"></div>`;
    neighborsEl.appendChild(div);
  }
  while (neighborsEl.children.length > neighbors.length) neighborsEl.lastChild.remove();

  neighbors.forEach((n, i) => {
    const el = neighborsEl.children[i];
    const c = classes.get(n.sample.classId);
    const img = el.querySelector('img');
    if (img.src !== n.sample.thumb) img.src = n.sample.thumb;
    img.classList.toggle('noflip', !!n.sample.up);
    img.style.borderColor = c ? `var(${c.colorVar})` : 'var(--muted)';
    el.querySelector('.sim').textContent = (n.sim*100).toFixed(0) + '%';
    const clsEl = el.querySelector('.cls');
    clsEl.textContent = c ? c.name : '?';
    clsEl.style.color = c ? `var(${c.colorVar})` : 'var(--muted)';
  });
}

/* ---------- model B ---------- */
document.getElementById('btnImportB').addEventListener('click', () =>
  document.getElementById('fileInputB').click());
document.getElementById('fileInputB').addEventListener('change', async e => {
  const file = e.target.files[0]; if (!file) return;
  const payload = JSON.parse(await file.text());
  shadow = {
    samples: payload.samples.map(s => ({ ...s, emb: l2Normalize(s.emb) })),
    els: new Map()
  };
  shadowBars.innerHTML = '';
  payload.classes.forEach((meta, i) => {
    const row = document.createElement('div');
    row.className = 'srow';
    const colorVar = '--c' + (i % N_COLORS + 1);
    row.innerHTML = `<b>${meta.name}</b>
      <div class="bar-track"><div class="bar-fill" style="background:var(${colorVar})"></div><div class="bar-pct">–</div></div>`;
    shadowBars.appendChild(row);
    shadow.els.set(meta.id, {
      fill: row.querySelector('.bar-fill'),
      pct: row.querySelector('.bar-pct')
    });
  });
  e.target.value = '';
  flash('flash.modelBLoaded');
});
function renderShadow(emb) {
  const res = predictOn(emb, shadow.samples);
  if (!res) return;
  for (const [id, els] of shadow.els) {
    const conf = res.confidences.get(id) ?? 0;
    els.fill.style.width = (conf*100).toFixed(0) + '%';
    els.pct.textContent = (conf*100).toFixed(0) + '%';
  }
}

/* ---------- export / import / opslag ---------- */
function buildPayload() {
  return {
    version: 4,
    createdAt: new Date().toISOString(),
    classes: [...classes.entries()].map(([id, c]) => ({ id, name: c.name })),
    samples: samples.map(s => ({
      id: s.id, classId: s.classId, up: !!s.up,
      emb: Array.from(s.emb, x => Math.round(x*1e4)/1e4),
      thumb: s.thumb
    }))
  };
}
function importPayload(payload) {
  resetAll(false);
  for (const meta of payload.classes) addClass(meta.name, meta.id);
  for (const s of payload.samples) {
    const sample = { id: s.id, classId: s.classId, up: !!s.up,
                     emb: l2Normalize(s.emb), thumb: s.thumb };
    samples.push(sample);
    addSampleToGallery(sample);
    const num = parseInt(s.id.slice(1), 10);
    if (!isNaN(num) && num > sampleCounter) sampleCounter = num;
  }
  for (const [id] of classes) updateCount(id);
  schedulePCA();
}

document.getElementById('btnExport').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(buildPayload())], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'vision-lab-model.json';
  a.click();
  URL.revokeObjectURL(a.href);
});
document.getElementById('btnImport').addEventListener('click', () =>
  document.getElementById('fileInput').click());
document.getElementById('fileInput').addEventListener('change', async e => {
  const file = e.target.files[0]; if (!file) return;
  importPayload(JSON.parse(await file.text()));
  saveSoon();
  e.target.value = '';
});

let saveTimer = null;
function saveSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem('tm_state', JSON.stringify(buildPayload()));
      flash('flash.autosaveOk');
    } catch (err) {
      flash('flash.autosaveFail');
    }
  }, 1500);
}
let flashTimer = null;
function flash(key) {
  statusEl.textContent = t(key);
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => { statusEl.textContent = t(baseStatusKey); flashTimer = null; }, 2000);
}

/* ---------- privacy ---------- */
function renderPrivacy() {
  const el = document.getElementById('privStats');
  const size = (localStorage.getItem('tm_state') || '').length;
  const rows = [...classes.entries()].map(([id, c]) =>
    `<div class="privstat">${t('privacy.statsClass', { name: c.name })} <b>${samples.filter(s => s.classId === id).length}</b> ${t('privacy.statsExamples')}</div>`).join('');
  el.innerHTML = `
    <div class="privstat">${t('privacy.statsTotal')} <b>${samples.length}</b></div>
    ${rows}
    <div class="privstat">${t('privacy.statsMemory')} <b>${(size/1024).toFixed(0)}</b> ${t('privacy.statsKb')}</div>`;
}
document.getElementById('btnDestroy').addEventListener('click', () => {
  localStorage.removeItem('tm_state');
  resetAll(false);
  shadow = null;
  shadowBars.innerHTML =
    `<p style="color:var(--muted);font-size:.68rem" data-i18n="cmp.empty">${t('cmp.empty')}</p>`;
  addClass(); addClass();
  document.getElementById('ovPrivacy').classList.remove('open');
  flash('flash.allDestroyed');
});

/* ---------- preset ---------- */
function loadPreset() {
  resetAll(false);
  addClass(t('preset.classIn'));
  addClass(t('preset.classOut'));
  openModal('ovPreset');
  saveSoon();
}

/* ---------- reset ---------- */
function resetAll(confirmFirst = true) {
  if (confirmFirst && !confirm(t('reset.confirm'))) return true;
  samples = []; sampleCounter = 0;
  for (const [, c] of classes) c.els.card.remove();
  classes.clear(); classCounter = 0;
  neighborsEl.innerHTML = '';
  verdictEl.textContent = '—'; verdictEl.style.color = '';
  pca = null;
  if (confirmFirst) localStorage.removeItem('tm_state');
  return false;
}
document.getElementById('btnReset').addEventListener('click', () => {
  if (!resetAll(true)) { addClass(); addClass(); }
});
document.getElementById('btnAddClass').addEventListener('click', () => { addClass(); saveSoon(); });

/* ---------- presenter ---------- */
function setPresenter(on) {
  document.body.classList.toggle('presenter', on);
  if (on) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else if (document.fullscreenElement) {
    document.exitFullscreen?.();
  }
}
function togglePresenter() {
  setPresenter(!document.body.classList.contains('presenter'));
}
document.getElementById('btnPresenter').addEventListener('click', togglePresenter);
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.overlay.open').forEach(ov => ov.classList.remove('open'));
    setPresenter(false);
  }
  if (e.key.toLowerCase() === 'p' && !e.target.matches('input')) togglePresenter();
});
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) document.body.classList.remove('presenter');
});
document.getElementById('presenterHint').addEventListener('click', () => setPresenter(false));

document.getElementById('btnLang').addEventListener('click', () => {
  setLang(lang === 'nl' ? 'en' : 'nl');
  if (document.getElementById('ovQR').classList.contains('open')) renderQR();
});
applyLang();

init().catch(err => {
  statusEl.textContent = t('status.error', { msg: err.message });
  console.error(err);
});
