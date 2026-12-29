/* Fitness System v2 - state and helpers. Created by Soumyadeep Mal. */
var KEY = 'fs_v2';
var S = loadState();

function defaults() {
  return { v: 2, onboarded: false, place: null, diff: 'beginner', plan: 'home-beginner',
    logs: {}, weights: {}, photos: {}, created: dk() };
}
function loadState() {
  try {
    var raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && raw.v === 2) return Object.assign(defaults(), raw);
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
/* Monday of the week that holds k */
function weekStart(k) {
  var d = parseKey(k), shift = (d.getDay() + 6) % 7;
  return addDays(k, -shift);
}

/* ---- plan ---- */
function plan() {
  var key = (S.place || 'home') + '-' + (S.diff || 'beginner');
  return PLANS[key] || PLANS[S.plan] || PLANS['home-beginner'];
}
function dayInfo(k) { return plan().week[dowOf(k)]; }
function logOf(k) { return S.logs[k] || null; }
function isDone(k) { var l = logOf(k); return !!(l && l.done); }

function streak() {
  var n = 0, k = dk(), guard = 0;
  if (!isDone(k)) k = addDays(k, -1);
  while (guard++ < 400) {
    var info = dayInfo(k);
    if (isDone(k)) n++;
    else if (info.type === 'rest') { /* rest does not break it */ }
    else break;
    k = addDays(k, -1);
  }
  return n;
}

/* ---- week photo rule ---- */
function weekPhoto(k) { return S.photos[isoWeek(k)] || null; }
function weekWorkouts(k) {
  var start = weekStart(k), n = 0;
  for (var i = 0; i < 7; i++) if (isDone(addDays(start, i))) n++;
  return n;
}
/* a week counts as complete only with its photo and at least one workout */
function weekComplete(k) { return !!(weekPhoto(k) && weekWorkouts(k) > 0); }

function toast(msg) {
  var el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(el._t);
  el._t = setTimeout(function () { el.classList.remove('on'); }, 2600);
}
