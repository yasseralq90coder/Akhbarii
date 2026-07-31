/* ============================================================
   MyNews — app.js  (v2)
   لوحة أخبار Bento · مصادر عربية وغربية · إعدادات · نسخ احتياطي
   استئناف يوتيوب · يعمل دون إنترنت (PWA)
   ============================================================ */

'use strict';

const YT = id => 'https://www.youtube.com/feeds/videos.xml?channel_id=' + id;

/* ------------------------------------------------------------
   1) الصناديق ومصادرها (منسّقة ومُختبَرة — عربية وغربية)
   ------------------------------------------------------------ */
const BOX_META = [
  { key: 'computing', label: 'الحاسب والأنظمة' },
  { key: 'gaming',    label: 'الألعاب والريترو' },
  { key: 'sports',    label: 'الرياضة' },
  { key: 'knowledge', label: 'المعرفة والتاريخ' },
  { key: 'religion',  label: 'الدين — على منهج السلف' },
  { key: 'media',     label: 'ميديا ويوتيوب' },
];
const BOXES = BOX_META.map(b => b.key);
const WIDE_BOXES = new Set(['religion', 'media']); // بطاقات أفقية بأسلوب الفيديو

const SOURCES = {
  computing: [
    { name: 'عربي · البوابة التقنية', url: 'https://aitnews.com/feed/' },
    { name: 'عربي · عرب هاردوير',     url: 'https://www.arabhardware.net/feed' },
    { name: 'عربي · تك عربي',         url: 'https://www.tech-wd.com/wd/feed/' },
    { name: 'عربي · أنلمتد تك',        url: 'https://www.unlimit-tech.com/feed' },
    { name: 'The Verge',      url: 'https://www.theverge.com/rss/index.xml' },
    { name: "Tom's Hardware", url: 'https://www.tomshardware.com/feeds/all' },
    { name: 'TechRadar',      url: 'https://www.techradar.com/rss' },
    { name: 'Engadget',       url: 'https://www.engadget.com/rss.xml' },
    { name: '9to5Mac',        url: 'https://9to5mac.com/feed/' },
    { name: 'XDA',            url: 'https://www.xda-developers.com/feed/' },
    { name: 'Ars Technica',   url: 'https://feeds.arstechnica.com/arstechnica/index' },
    { name: 'Phoronix',       url: 'https://www.phoronix.com/rss.php' },
    { name: 'OMG! Linux',     url: 'https://www.omglinux.com/feed/' },
    { name: 'Hacker News',    url: 'https://hnrss.org/frontpage' },
  ],
  gaming: [
    { name: 'عربي · IGN الشرق',  url: 'https://me.ign.com/ar/feed.xml' },
    { name: 'عربي · سعودي جيمر', url: 'https://www.saudigamer.com/feed/' },
    { name: 'ريترو · RetroRGB',  url: 'https://www.retrorgb.com/feed' },
    { name: 'IGN',              url: 'https://feeds.ign.com/ign/all' },
    { name: 'Eurogamer',        url: 'https://www.eurogamer.net/feed' },
    { name: 'PC Gamer',         url: 'https://www.pcgamer.com/rss/' },
    { name: 'Polygon',          url: 'https://www.polygon.com/rss/index.xml' },
    { name: 'RockPaperShotgun', url: 'https://www.rockpapershotgun.com/feed' },
    { name: 'GamesRadar',       url: 'https://www.gamesradar.com/rss/' },
  ],
  sports: [
    { name: 'عربي · سكاي نيوز', url: 'https://www.skynewsarabia.com/rss/sport.xml' },
    { name: 'BBC Sport',       url: 'https://feeds.bbci.co.uk/sport/rss.xml' },
    { name: 'Sky · Football',  url: 'https://www.skysports.com/rss/12040' },
    { name: 'ESPN',            url: 'https://www.espn.com/espn/rss/news' },
    { name: 'Guardian',        url: 'https://www.theguardian.com/football/rss' },
  ],
  knowledge: [
    { name: 'عربي · الجزيرة',        url: 'https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9' },
    { name: 'عربي · وثائقية الجزيرة', url: YT('UC0LSnqrwqtMwl2YwfUpO66g') },
    { name: 'The Marginalian',  url: 'https://www.themarginalian.org/feed/' },
    { name: 'Aeon',             url: 'https://aeon.co/feed.rss' },
    { name: 'History Today',    url: 'https://www.historytoday.com/feed/rss.xml' },
    { name: 'Big Think',        url: 'https://bigthink.com/feed/' },
    { name: 'Smithsonian',      url: 'https://www.smithsonianmag.com/rss/latest_articles/' },
    { name: 'Quanta',           url: 'https://api.quantamagazine.org/feed/' },
  ],
  religion: [
    { name: 'زين خير الله',    url: YT('UCQKqsmz6fY_4l5ilNpJ5iSw') },
    { name: 'مناظرات زين',     url: YT('UCH0uWkvC135EY6VH1IPwGjg') },
    { name: 'ميراث الأنبياء',  url: YT('UCMgtvQNueoOwjAgo-fMF-lQ') },
    { name: 'عبدالرزاق البدر', url: YT('UCqbQQlL9BOIKrjay7w0udoQ') },
    { name: 'طريق الإسلام',    url: YT('UCc2X2RJPv2xjWSajbrDBx-g') },
    { name: 'قناة زاد',        url: YT('UCOll3M-P7oKs5cSrQ9ytt6g') },
  ],
  media: [
    { name: 'يوتيوب · الدحيح',      url: YT('UCqW7G8SmyeEeQYzLOk5tdSg') },
    { name: 'يوتيوب · المرصد',      url: YT('UCX4CWXcBE0hQ1AeC7cnStPA') },
    { name: 'YouTube · Veritasium', url: YT('UCHnyfMqiRRG1u-2MsSQLbXA') },
    { name: 'YouTube · Kurzgesagt', url: YT('UCsXVk37bltHxD1rDPwtNM8Q') },
    { name: 'The Verge',    url: 'https://www.theverge.com/rss/index.xml' },
    { name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/index' },
  ],
};

const RSS_API = 'https://api.rss2json.com/v1/api.json?rss_url=';   // مصدر أساسي (كما هو مطلوب)
const CORS_PROXY = 'https://corsproxy.io/?url=';                    // فاصل احتياطي لتحليل XML

/* مفاتيح التخزين المحلي */
const LS = {
  read:   'mynews_read_v1',
  custom: 'mynews_custom_v1',
  active: 'mynews_active_src_v1',
  cache:  'mynews_cache_v1',
  config: 'mynews_config_v1',
  watch:  'mynews_watch_v1',
};

const DEFAULT_CONFIG = {
  itemCount: 6,
  fontScale: 1,
  accent: '#6ea8fe',
  hiddenBoxes: [],
  disabledSources: {},   // { box: [url, ...] }
  prayerMethod: 4,
  city: '',
};

/* ------------------------------------------------------------
   2) الحالة
   ------------------------------------------------------------ */
const state = {
  read:   new Set(JSON.parse(localStorage.getItem(LS.read) || '[]')),
  custom: JSON.parse(localStorage.getItem(LS.custom) || '{}'),
  active: JSON.parse(localStorage.getItem(LS.active) || '{}'),
  config: Object.assign({}, DEFAULT_CONFIG, JSON.parse(localStorage.getItem(LS.config) || '{}')),
  watch:  JSON.parse(localStorage.getItem(LS.watch) || '{}'),
  articles: {},
};

/* كل مصادر صندوق (مدمجة) — للإدارة */
function allSources(box) {
  const custom = (state.custom[box] || []).map(s => ({ ...s, custom: true }));
  return [...(SOURCES[box] || []), ...custom];
}
/* المصادر الفعّالة فقط (بعد استبعاد المعطّلة) */
function sourcesFor(box) {
  const off = state.config.disabledSources[box] || [];
  return allSources(box).filter(s => !off.includes(s.url));
}

/* ------------------------------------------------------------
   3) أدوات
   ------------------------------------------------------------ */
const $ = (s, r = document) => r.querySelector(s);
const uid = s => 'a' + Math.abs([...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7));

function saveRead()   { localStorage.setItem(LS.read, JSON.stringify([...state.read])); }
function saveActive() { localStorage.setItem(LS.active, JSON.stringify(state.active)); }
function saveCustom() { localStorage.setItem(LS.custom, JSON.stringify(state.custom)); }
function saveConfig() { localStorage.setItem(LS.config, JSON.stringify(state.config)); }
function saveWatch()  { localStorage.setItem(LS.watch, JSON.stringify(state.watch)); }

function stripHtml(html = '') {
  const d = document.createElement('div'); d.innerHTML = html;
  return (d.textContent || '').replace(/\s+/g, ' ').trim();
}
function timeAgo(dateStr) {
  const d = new Date(dateStr); if (isNaN(d)) return '';
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 3600) return `منذ ${Math.max(1, Math.round(diff / 60))} د`;
  if (diff < 86400) return `منذ ${Math.round(diff / 3600)} س`;
  return `منذ ${Math.round(diff / 86400)} يوم`;
}
function fmtTime(s) {
  s = Math.floor(s || 0);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60, p = n => String(n).padStart(2, '0');
  return h ? `${h}:${p(m)}:${p(ss)}` : `${m}:${p(ss)}`;
}
function youtubeId(item) {
  const src = (item.link || '') + ' ' + (item.guid || '') + ' ' + (item.ytId || '');
  const m = src.match(/(?:youtu\.be\/|\/shorts\/|\/embed\/|[?&]v=|yt:video:)([\w-]{11})/);
  return m ? m[1] : '';
}
function firstImage(item) {
  if (item.thumbnail) return item.thumbnail;
  if (item.enclosure && item.enclosure.link) return item.enclosure.link;
  const m = (item.content || item.description || '').match(/<img[^>]+src="([^">]+)"/i);
  if (m) return m[1];
  const yt = youtubeId(item);
  return yt ? `https://i.ytimg.com/vi/${yt}/mqdefault.jpg` : '';
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ------------------------------------------------------------
   4) محرّك الجلب — rss2json ثم بروكسي ثم كاش محلي
   ------------------------------------------------------------ */
async function fetchViaRss2Json(url) {
  const res = await fetch(RSS_API + encodeURIComponent(url));
  const data = await res.json();
  if (data.status !== 'ok' || !Array.isArray(data.items) || !data.items.length)
    throw new Error(data.message || 'rss2json: لا عناصر');
  return { feed: (data.feed && data.feed.title) || '', items: data.items };
}
function xText(el, ...tags) {
  for (const tag of tags) { const n = el.getElementsByTagName(tag)[0]; if (n && n.textContent) return n.textContent.trim(); }
  return '';
}
function xAttr(el, tag, attr) { const n = el.getElementsByTagName(tag)[0]; return n ? (n.getAttribute(attr) || '') : ''; }

async function fetchViaProxy(url) {
  const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 9000);
  let txt;
  try { txt = await (await fetch(CORS_PROXY + encodeURIComponent(url), { signal: ctrl.signal })).text(); }
  finally { clearTimeout(timer); }

  const doc = new DOMParser().parseFromString(txt, 'text/xml');
  if (doc.querySelector('parsererror')) throw new Error('proxy: XML غير صالح');
  const feedTitle = xText(doc, 'title');
  const isAtom = doc.getElementsByTagName('entry').length > 0 && doc.getElementsByTagName('item').length === 0;
  const nodes = [...doc.getElementsByTagName(isAtom ? 'entry' : 'item')];
  if (!nodes.length) throw new Error('proxy: لا عناصر');

  const items = nodes.map(n => {
    let link = xText(n, 'link');
    if (!link) {
      for (const l of n.getElementsByTagName('link')) {
        const rel = l.getAttribute('rel');
        if (!rel || rel === 'alternate') { link = l.getAttribute('href') || ''; break; }
      }
    }
    const thumbnail = xAttr(n, 'media:thumbnail', 'url') || xAttr(n, 'media:content', 'url') || xAttr(n, 'enclosure', 'url');
    return {
      title: xText(n, 'title'), link,
      guid: xText(n, 'guid', 'id'), ytId: xText(n, 'yt:videoId'),
      pubDate: xText(n, 'pubDate', 'published', 'updated', 'dc:date'),
      author: xText(n, 'dc:creator', 'author', 'name'),
      description: xText(n, 'media:description', 'description', 'summary'),
      content: xText(n, 'content:encoded', 'content') || xText(n, 'description', 'summary'),
      thumbnail, enclosure: { link: xAttr(n, 'enclosure', 'url') },
    };
  });
  return { feed: feedTitle, items };
}
function cacheGet() { try { return JSON.parse(localStorage.getItem(LS.cache) || '{}'); } catch { return {}; } }
function cachePut(url, payload) {
  const c = cacheGet(); c[url] = { t: Date.now(), feed: payload.feed, items: payload.items.slice(0, 12) };
  try { localStorage.setItem(LS.cache, JSON.stringify(c)); } catch {}
}

/* الدالة العامة المطلوبة */
async function fetchRSS(url, containerId) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.innerHTML = '<div class="feed-skeleton"><i></i><i></i><i></i></div>';

  let payload, err = '';
  try { payload = await fetchViaRss2Json(url); }
  catch (e1) {
    err = e1.message;
    try { payload = await fetchViaProxy(url); }
    catch (e2) { const c = cacheGet()[url]; if (c && c.items) payload = c; }
  }

  if (!payload || !payload.items || !payload.items.length) {
    box.innerHTML = `<div class="feed-error">تعذّر جلب هذا المصدر حالياً.<br><small>${err || ''}</small>
      <button type="button">إعادة المحاولة</button></div>`;
    box.querySelector('button').addEventListener('click', () => fetchRSS(url, containerId));
    return;
  }
  cachePut(url, payload);
  renderFeed(box, payload, WIDE_BOXES.has(containerId));
}

function renderFeed(box, payload, wide) {
  const items = payload.items.slice(0, Math.max(3, state.config.itemCount | 0));
  box.innerHTML = '';

  items.forEach((item, i) => {
    const id = uid(item.link || item.title || String(i));
    state.articles[id] = { ...item, source: payload.feed || '' };

    const ytId = youtubeId(item);
    const watch = ytId ? state.watch[ytId] : null;
    const img = firstImage(item);
    const meta = `<div class="fi-meta"><span>${timeAgo(item.pubDate)}</span></div>`;
    const isLive = /بث مباشر|مباشر الآن|\blive\b/i.test(item.title || '');
    const pct = watch && watch.d ? Math.min(100, Math.round((watch.t / watch.d) * 100)) : 0;
    const progressHtml = watch && watch.t > 5
      ? `<div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>` : '';
    const liveHtml = isLive ? '<span class="live-badge">● مباشر</span>' : '';

    const a = document.createElement('a');
    a.className = 'feed-item' + (state.read.has(id) ? ' read' : '') + (watch && watch.done ? ' watched' : '');
    a.href = item.link || '#'; a.dataset.id = id;

    if (wide) {
      a.innerHTML = `
        <div class="media-thumb-wrap">
          ${img ? `<img class="fi-thumb" src="${img}" loading="lazy" alt="">` : '<div class="fi-thumb"></div>'}
          <span class="play-badge">▶</span>${liveHtml}${progressHtml}
        </div>
        <div class="fi-body"><div class="fi-title">${item.title || ''}</div>${meta}</div>`;
    } else {
      a.innerHTML = `
        <span class="fi-index">${i + 1}</span>
        ${img ? `<img class="fi-thumb" src="${img}" loading="lazy" alt="">` : ''}
        <div class="fi-body"><div class="fi-title">${item.title || ''}</div>${meta}</div>`;
    }
    a.addEventListener('click', e => { e.preventDefault(); openArticle(id); });
    box.appendChild(a);
  });
}

/* ------------------------------------------------------------
   5) النافذة المنبثقة — مقال أو فيديو مع استئناف
   ------------------------------------------------------------ */
function openArticle(id) { const it = state.articles[id]; if (it) openItem(it); }

function openItem(item) {
  const id = uid(item.link || item.title || '');
  state.read.add(id); saveRead();
  document.querySelectorAll(`.feed-item[data-id="${id}"]`).forEach(el => el.classList.add('read'));

  $('#modalSource').textContent = item.source || '';
  $('#modalTitle').textContent = item.title || '';
  $('#modalMeta').innerHTML = [
    item.author ? `✍️ ${stripHtml(item.author)}` : '',
    item.pubDate ? `🕒 ${new Date(item.pubDate).toLocaleString('ar')}` : '',
  ].filter(Boolean).map(s => `<span>${s}</span>`).join('');

  const ytId = youtubeId(item);
  if (ytId) {
    const w = state.watch[ytId];
    const start = (w && !w.done && w.t > 5) ? Math.floor(w.t) : 0;
    $('#modalContent').innerHTML =
      `<div class="video-mount" id="ytmount"></div>` +
      (start ? `<p class="resume-note">▶ استُؤنف من ${fmtTime(start)}</p>` : '') +
      `<div class="vid-desc">${stripHtml(item.description || '').slice(0, 600)}</div>`;
    playYouTube('ytmount', ytId, start, item);
  } else {
    const content = (item.content && item.content.length > (item.description || '').length)
      ? item.content : (item.description || 'لا يتوفر محتوى مُعاين. افتح المصدر الأصلي.');
    $('#modalContent').innerHTML = content;
  }
  $('#modalOpen').href = item.link || '#';
  openModal('#modal');
}

/* ------------------------------------------------------------
   6) مشغّل يوتيوب (IFrame API) + تتبّع التقدّم
   ------------------------------------------------------------ */
let ytApiPromise = null, ytPlayer = null, ytPoll = null, ytCurrent = null;

function loadYTApi() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(); };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => reject(new Error('yt-api'));
    document.head.appendChild(s);
    setTimeout(() => { if (!(window.YT && window.YT.Player)) reject(new Error('yt-timeout')); }, 8000);
  });
  return ytApiPromise;
}
function playYouTube(mountId, videoId, start, item) {
  ytCurrent = { videoId, item };
  loadYTApi().then(() => {
    ytPlayer = new window.YT.Player(mountId, {
      videoId, host: 'https://www.youtube-nocookie.com',
      playerVars: { start: start || 0, rel: 0, modestbranding: 1, playsinline: 1, origin: location.origin },
      events: { onStateChange: onYtState },
    });
  }).catch(() => {
    const m = document.getElementById(mountId);
    if (m) m.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}?start=${start || 0}"
      allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  });
}
function onYtState(e) {
  const S = window.YT.PlayerState;
  if (e.data === S.PLAYING) { clearInterval(ytPoll); ytPoll = setInterval(() => saveYtProgress(), 5000); }
  else if (e.data === S.ENDED) { saveYtProgress(true); }
  else { saveYtProgress(); }
}
function saveYtProgress(ended) {
  if (!ytPlayer || !ytCurrent || !ytPlayer.getCurrentTime) return;
  const t = ytPlayer.getCurrentTime() || 0, d = ytPlayer.getDuration() || 0;
  const done = ended === true || (d > 0 && t / d >= 0.95);
  const it = ytCurrent.item, vid = ytCurrent.videoId;
  state.watch[vid] = {
    t, d, done, ts: Date.now(),
    title: it.title || '', ch: it.source || '',
    link: it.link || `https://youtu.be/${vid}`,
    thumb: it.thumbnail || `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`,
  };
  saveWatch(); updateContinueBadge();
}
function stopYt() {
  if (ytPoll) { clearInterval(ytPoll); ytPoll = null; }
  if (ytPlayer) { try { saveYtProgress(); } catch {} try { ytPlayer.destroy(); } catch {} ytPlayer = null; }
  ytCurrent = null;
}

/* ------------------------------------------------------------
   7) أكمل المشاهدة
   ------------------------------------------------------------ */
function watchInProgress() {
  return Object.entries(state.watch)
    .filter(([, w]) => !w.done && w.t > 5 && (!w.d || w.t / w.d < 0.97))
    .sort((a, b) => b[1].ts - a[1].ts);
}
function updateContinueBadge() {
  const n = watchInProgress().length, b = $('#continueCount');
  b.textContent = n; b.classList.toggle('show', n > 0);
}
function renderContinue() {
  const list = $('#continueList'), items = watchInProgress();
  if (!items.length) { list.innerHTML = '<div class="continue-empty">لا توجد مقاطع قيد المشاهدة. ابدأ فيديو من قسم الدين أو الميديا وسيظهر هنا.</div>'; return; }
  list.innerHTML = '';
  items.forEach(([vid, w]) => {
    const pct = w.d ? Math.min(100, Math.round(w.t / w.d * 100)) : 0;
    const el = document.createElement('div'); el.className = 'cw-item';
    el.innerHTML = `
      <div class="cw-thumbwrap">
        <img class="cw-thumb" src="${w.thumb}" alt="">
        <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
      </div>
      <div class="cw-body">
        <div class="cw-title">${w.title || 'مقطع'}</div>
        <div class="cw-sub">${w.ch || ''} · ${fmtTime(w.t)}${w.d ? ' / ' + fmtTime(w.d) : ''} (${pct}%)</div>
      </div>
      <div class="cw-actions">
        <button class="cw-btn primary" data-a="resume">▶ تابع</button>
        <button class="cw-btn skip" data-a="skip">تخطَّ</button>
        <button class="cw-btn" data-a="remove">حذف</button>
      </div>`;
    el.querySelector('[data-a=resume]').onclick = () => openWatchVideo(vid);
    el.querySelector('[data-a=skip]').onclick   = () => { state.watch[vid].done = true; saveWatch(); renderContinue(); updateContinueBadge(); };
    el.querySelector('[data-a=remove]').onclick = () => { delete state.watch[vid]; saveWatch(); renderContinue(); updateContinueBadge(); };
    list.appendChild(el);
  });
}
function openWatchVideo(vid) {
  const w = state.watch[vid]; if (!w) return;
  closeModal('#continueModal');
  openItem({ title: w.title, link: w.link || `https://youtu.be/${vid}`, source: w.ch, description: '', guid: 'yt:video:' + vid, thumbnail: w.thumb });
}

/* ------------------------------------------------------------
   8) التبويبات والتحديث
   ------------------------------------------------------------ */
function buildTabs() {
  let visIdx = 0;
  BOX_META.forEach(({ key: box }) => {
    const wrap = document.querySelector(`.src-tabs[data-box="${box}"]`);
    if (!wrap) return;
    const hidden = state.config.hiddenBoxes.includes(box);
    const list = sourcesFor(box);
    const activeIdx = Math.min(state.active[box] || 0, Math.max(0, list.length - 1));
    wrap.innerHTML = '';
    list.forEach((src, idx) => {
      const b = document.createElement('button');
      b.className = 'src-tab' + (idx === activeIdx ? ' active' : '');
      b.textContent = src.name;
      b.addEventListener('click', () => {
        state.active[box] = idx; saveActive();
        wrap.querySelectorAll('.src-tab').forEach(t => t.classList.remove('active'));
        b.classList.add('active');
        fetchRSS(src.url, box);
      });
      wrap.appendChild(b);
    });
    if (!hidden && list[activeIdx]) {
      const delay = (visIdx++) * 350;
      setTimeout(() => fetchRSS(list[activeIdx].url, box), delay);
    }
  });
}
function refreshAll() {
  const btn = $('#refreshBtn'); btn.classList.add('spinning');
  let visIdx = 0;
  BOXES.forEach(box => {
    if (state.config.hiddenBoxes.includes(box)) return;
    const list = sourcesFor(box); const idx = Math.min(state.active[box] || 0, Math.max(0, list.length - 1));
    if (list[idx]) setTimeout(() => fetchRSS(list[idx].url, box), (visIdx++) * 350);
  });
  setTimeout(() => btn.classList.remove('spinning'), 1800);
  toast('تم تحديث كل الصناديق');
}

/* ------------------------------------------------------------
   9) النوافذ (Modal)
   ------------------------------------------------------------ */
function openModal(sel) { const m = $(sel); m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); }
function closeModal(sel) {
  const m = $(sel); m.classList.remove('open'); m.setAttribute('aria-hidden', 'true');
  if (sel === '#modal') { stopYt(); $('#modalContent').innerHTML = ''; }
}

/* ------------------------------------------------------------
   10) التاريخ والساعة والصلوات
   ------------------------------------------------------------ */
function updateDates() {
  const now = new Date();
  try {
    $('#hijriDate').textContent = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',
      { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
  } catch { $('#hijriDate').textContent = ''; }
  $('#gregDate').textContent = new Intl.DateTimeFormat('ar', { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
}
function updateClock() {
  $('#clock').textContent = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit', hour12: false });
}
const PRAYERS = { Fajr: 'الفجر', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
function renderPrayers(t) {
  const el = $('#prayers'); const names = Object.keys(PRAYERS); const now = new Date();
  let next = null;
  for (const n of names) { const [h, m] = t[n].split(':').map(Number); const pt = new Date(now); pt.setHours(h, m, 0, 0); if (pt > now) { next = n; break; } }
  if (!next) next = 'Fajr';
  el.innerHTML = names.map(n => `<div class="prayer ${n === next ? 'is-next' : ''}">
    <div class="p-name">${PRAYERS[n]}</div><div class="p-time">${t[n]}</div></div>`).join('');
}
async function loadPrayersByCoords(lat, lon) {
  try {
    const d = await (await fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=${state.config.prayerMethod}`)).json();
    renderPrayers(d.data.timings);
  } catch { $('#prayers').innerHTML = '<div class="prayer-loading">تعذّر جلب المواقيت</div>'; }
}
async function loadPrayersByCity(city) {
  try {
    const d = await (await fetch(`https://api.aladhan.com/v1/timingsByAddress?address=${encodeURIComponent(city)}&method=${state.config.prayerMethod}`)).json();
    renderPrayers(d.data.timings);
  } catch { $('#prayers').innerHTML = '<div class="prayer-loading">تعذّر جلب المواقيت للمدينة</div>'; }
}
function initPrayers() {
  if (state.config.city) return loadPrayersByCity(state.config.city);
  const fallback = () => loadPrayersByCoords(21.4225, 39.8262); // مكة
  if (navigator.geolocation) navigator.geolocation.getCurrentPosition(
    p => loadPrayersByCoords(p.coords.latitude, p.coords.longitude), fallback, { timeout: 6000 });
  else fallback();
}

/* ------------------------------------------------------------
   11) تطبيق الإعدادات على الواجهة
   ------------------------------------------------------------ */
function applyConfig() {
  const c = state.config;
  document.documentElement.style.setProperty('--accent', c.accent);
  document.documentElement.style.fontSize = (c.fontScale * 100) + '%';
  BOX_META.forEach(({ key }) => {
    const w = document.querySelector(`[data-widget="${key}"]`);
    if (w) w.classList.toggle('is-hidden', c.hiddenBoxes.includes(key));
  });
}

/* ------------------------------------------------------------
   12) لوحة الإعدادات
   ------------------------------------------------------------ */
function renderSettings() {
  const c = state.config;
  $('#setItemCount').value = c.itemCount;
  $('#setFontScale').value = String(c.fontScale);
  $('#setAccent').value = c.accent;
  $('#setPrayerMethod').value = String(c.prayerMethod);
  $('#setCity').value = c.city || '';
  renderBoxList();
  renderSrcManager();
}
function renderBoxList() {
  const ul = $('#boxList'); ul.innerHTML = '';
  BOX_META.forEach(({ key, label }) => {
    const li = document.createElement('li');
    const on = !state.config.hiddenBoxes.includes(key);
    li.innerHTML = `<input type="checkbox" ${on ? 'checked' : ''}><span class="box-name">${label}</span>`;
    li.querySelector('input').addEventListener('change', e => {
      const set = new Set(state.config.hiddenBoxes);
      if (e.target.checked) set.delete(key); else set.add(key);
      state.config.hiddenBoxes = [...set]; saveConfig(); applyConfig(); buildTabs();
    });
    ul.appendChild(li);
  });
}
function renderSrcManager() {
  const wrap = $('#srcManager'); wrap.innerHTML = '';
  BOX_META.forEach(({ key, label }) => {
    const off = state.config.disabledSources[key] || [];
    const g = document.createElement('div'); g.className = 'src-group';
    g.innerHTML = `<h4>${label}</h4>`;
    allSources(key).forEach(src => {
      const row = document.createElement('div'); row.className = 'src-row';
      const enabled = !off.includes(src.url);
      row.innerHTML = `<input type="checkbox" ${enabled ? 'checked' : ''}>
        <span class="src-label">${src.name}${src.custom ? ' ★' : ''}</span>
        ${src.custom ? '<button class="src-del">حذف</button>' : ''}`;
      row.querySelector('input').addEventListener('change', e => {
        const set = new Set(state.config.disabledSources[key] || []);
        if (e.target.checked) set.delete(src.url); else set.add(src.url);
        state.config.disabledSources[key] = [...set]; saveConfig(); buildTabs();
      });
      if (src.custom) row.querySelector('.src-del').addEventListener('click', () => {
        state.custom[key] = (state.custom[key] || []).filter(s => s.url !== src.url);
        saveCustom(); renderSrcManager(); buildTabs();
      });
      g.appendChild(row);
    });
    wrap.appendChild(g);
  });
}

/* ------------------------------------------------------------
   13) نسخ احتياطي JSON
   ------------------------------------------------------------ */
function exportBackup() {
  const data = { _app: 'MyNews', _v: 2, exportedAt: new Date().toISOString(),
    read: [...state.read], custom: state.custom, active: state.active, config: state.config, watch: state.watch };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `mynews-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click(); URL.revokeObjectURL(a.href);
  toast('تم تصدير النسخة ✓');
}
function importBackup(obj) {
  if (!obj || (obj._app !== 'MyNews' && !obj.config && !obj.custom)) { toast('ملف غير صالح'); return; }
  if (Array.isArray(obj.read)) { state.read = new Set(obj.read); saveRead(); }
  if (obj.custom) { state.custom = obj.custom; saveCustom(); }
  if (obj.active) { state.active = obj.active; saveActive(); }
  if (obj.watch) { state.watch = obj.watch; saveWatch(); }
  if (obj.config) { state.config = Object.assign({}, DEFAULT_CONFIG, obj.config); saveConfig(); }
  applyConfig(); renderSettings(); buildTabs(); updateContinueBadge(); initPrayers();
  toast('تم استيراد النسخة ✓');
}
function resetAll() {
  if (!confirm('سيتم مسح كل الإعدادات والمصادر وسجلّ القراءة والمشاهدة. متابعة؟')) return;
  Object.values(LS).forEach(k => localStorage.removeItem(k));
  location.reload();
}

/* ------------------------------------------------------------
   14) إضافة مصدر سريع
   ------------------------------------------------------------ */
function fillBoxSelect() {
  $('#feedBox').innerHTML = BOX_META.map(b => `<option value="${b.key}">${b.label}</option>`).join('');
}
function saveCustomFeed() {
  const box = $('#feedBox').value, name = $('#feedName').value.trim(), url = $('#feedUrl').value.trim();
  if (!name || !url) { toast('أدخل الاسم والرابط'); return; }
  state.custom[box] = state.custom[box] || [];
  state.custom[box].push({ name: '★ ' + name, url });
  saveCustom(); $('#feedName').value = ''; $('#feedUrl').value = '';
  closeModal('#feedModal'); buildTabs(); toast('تمت إضافة المصدر ✓');
}

/* ------------------------------------------------------------
   15) الشبكة + الأحداث + الإقلاع
   ------------------------------------------------------------ */
function updateNet() {
  const s = $('#netStatus'), online = navigator.onLine;
  s.classList.toggle('online', online); s.classList.toggle('offline', !online);
  s.title = online ? 'متصل' : 'غير متصل — يعمل من الكاش';
}
function bindEvents() {
  $('#modalClose').addEventListener('click', () => closeModal('#modal'));
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal('#modal'); });
  $('#feedModalClose').addEventListener('click', () => closeModal('#feedModal'));
  $('#feedModal').addEventListener('click', e => { if (e.target.id === 'feedModal') closeModal('#feedModal'); });
  $('#settingsClose').addEventListener('click', () => closeModal('#settingsModal'));
  $('#settingsModal').addEventListener('click', e => { if (e.target.id === 'settingsModal') closeModal('#settingsModal'); });
  $('#continueClose').addEventListener('click', () => closeModal('#continueModal'));
  $('#continueModal').addEventListener('click', e => { if (e.target.id === 'continueModal') closeModal('#continueModal'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') ['#modal','#feedModal','#settingsModal','#continueModal'].forEach(closeModal); });

  $('#refreshBtn').addEventListener('click', refreshAll);
  $('#addFeedBtn').addEventListener('click', () => openModal('#feedModal'));
  $('#feedSave').addEventListener('click', saveCustomFeed);
  $('#settingsBtn').addEventListener('click', () => { renderSettings(); openModal('#settingsModal'); });
  $('#continueBtn').addEventListener('click', () => { renderContinue(); openModal('#continueModal'); });

  // إعدادات فورية
  $('#setItemCount').addEventListener('change', e => { state.config.itemCount = Math.max(3, Math.min(30, +e.target.value || 6)); saveConfig(); refreshAll(); });
  $('#setFontScale').addEventListener('change', e => { state.config.fontScale = +e.target.value; saveConfig(); applyConfig(); });
  $('#setAccent').addEventListener('input', e => { state.config.accent = e.target.value; saveConfig(); applyConfig(); });
  $('#setPrayerMethod').addEventListener('change', e => { state.config.prayerMethod = +e.target.value; saveConfig(); initPrayers(); });
  $('#setCityApply').addEventListener('click', () => { state.config.city = $('#setCity').value.trim(); saveConfig(); initPrayers(); toast('تم تطبيق المدينة'); });

  // نسخ احتياطي
  $('#exportBtn').addEventListener('click', exportBackup);
  $('#importBtn').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => { try { importBackup(JSON.parse(r.result)); } catch { toast('JSON غير صالح'); } }; r.readAsText(f);
  });
  $('#importTextBtn').addEventListener('click', () => { try { importBackup(JSON.parse($('#jsonArea').value)); } catch { toast('JSON غير صالح'); } });
  $('#resetBtn').addEventListener('click', resetAll);

  window.addEventListener('online', updateNet);
  window.addEventListener('offline', updateNet);
}
function init() {
  fillBoxSelect();
  bindEvents();
  applyConfig();
  updateDates(); updateClock();
  setInterval(updateClock, 10000);
  setInterval(updateDates, 1800000);
  updateNet(); initPrayers();
  updateContinueBadge();
  buildTabs();

  if ('serviceWorker' in navigator)
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
document.addEventListener('DOMContentLoaded', init);
window.fetchRSS = fetchRSS;
