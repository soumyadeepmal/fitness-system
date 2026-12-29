/* Fitness System - core state and helpers. Made by Soumyadeep. */
var KEY = 'fs_v1';
var S = loadState();

function defaults() {
  return { v: 1, plan: 'home-beginner', place: 'home', level: 'beginner',
    logs: {}, weights: {}, photos: {}, xp: 0, created: dk() };
}
function loadState() {
  try {
    var raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && raw.v === 1) return Object.assign(defaults(), raw);
  } catch (e) {}
  return defaults();
}
function saveState() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('Phone storage full. Delete an old photo.'); }
}

/* ---- dates ---- */
function pad(n) { return (n < 10 ? '0' : '') + n; }
function dk(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parseKey(k) { var p = k.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function addDays(k, n) { var d = parseKey(k); d.setDate(d.getDate() + n); return dk(d); }
function dowOf(k) { return parseKey(k).getDay(); }
function prettyDay(k) {
  var t = dk();
  if (k === t) return 'Today';
  if (k === addDays(t, -1)) return 'Yesterday';
  return parseKey(k).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}
function isoWeek(k) {
  var d = parseKey(k);
  var t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  t.setDate(t.getDate() + 4 - (t.getDay() || 7));
  var y0 = new Date(t.getFullYear(), 0, 1);
  var w = Math.ceil((((t - y0) / 86400000) + 1) / 7);
  return t.getFullYear() + '-W' + pad(w);
}

/* ---- plan helpers ---- */
function plan() { return PLANS[S.plan] || PLANS['home-beginner']; }
function dayInfo(k) { return plan().week[dowOf(k)]; }
function logOf(k) { return S.logs[k] || null; }
function isDone(k) { var l = logOf(k); return !!(l && l.done); }

function streak() {
  var n = 0, k = dk(), guard = 0;
  if (!isDone(k)) k = addDays(k, -1); /* today can still be pending */
  while (guard++ < 400) {
    var info = dayInfo(k);
    if (isDone(k)) n++;
    else if (info.type === 'rest') { /* rest days do not break it */ }
    else break;
    k = addDays(k, -1);
  }
  return n;
}

function levelInfo() {
  var xp = S.xp || 0, i = 0;
  for (var j = 0; j < LEVELS.length; j++) if (xp >= LEVELS[j].xp) i = j;
  var cur = LEVELS[i], next = LEVELS[i + 1] || null;
  var base = cur.xp, span = next ? next.xp - base : 1;
  var pct = next ? Math.min(100, Math.round(((xp - base) / span) * 100)) : 100;
  return { n: i + 1, name: cur.name, xp: xp, next: next, pct: pct, toNext: next ? next.xp - xp : 0 };
}

function addXp(n) { S.xp = (S.xp || 0) + n; saveState(); }

function toast(msg) {
  var el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(el._t);
  el._t = setTimeout(function () { el.classList.remove('on'); }, 2200);
}
