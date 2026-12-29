/* Fitness System - events, photo, start. */

document.addEventListener('click', function (ev) {
  var el = ev.target.closest('[data-act]');
  if (!el) return;
  var act = el.getAttribute('data-act'), v = el.getAttribute('data-v');

  if (act === 'tab') { TAB = v; location.hash = v; render(); return; }
  if (act === 'place') {
    S.place = v; S.level = S.level || 'beginner';
    S.plan = v + '-' + S.level; saveState(); render(); return;
  }
  if (act === 'level') {
    S.level = v; S.plan = S.place + '-' + v; saveState(); render(); return;
  }
  if (act === 'start') { openWorkout(); return; }
  if (act === 'close') { closeWorkout(); return; }
  if (act === 'set') { toggleSet(+el.getAttribute('data-i'), +el.getAttribute('data-j')); return; }
  if (act === 'stop-rest') { stopTimer(); return; }
  if (act === 'finish') { finishWorkout(); return; }
  if (act === 'ex-open') { el.classList.toggle('open'); return; }

  if (act === 'quick-done') {
    var k = dk(), l = ensureLog(k);
    l.done = !l.done;
    if (l.done && !l.xpGiven) { l.xpGiven = true; addXp(10); }
    saveState(); render(); toast(l.done ? 'Done. +10 XP' : 'Undone'); return;
  }
  if (act === 'toggle-done') {
    var kk = dk(), ll = ensureLog(kk);
    ll.done = !ll.done;
    if (ll.done && !ll.xpGiven) { ll.xpGiven = true; addXp(10); }
    saveState(); render(); toast(ll.done ? 'Marked done. +10 XP' : 'Undone'); return;
  }
  if (act === 'save-weight') {
    var inp = document.getElementById('weightInput');
    saveWeight(inp && inp.value); return;
  }
  if (act === 'save-log') {
    var wi = document.getElementById('logWeight'), ni = document.getElementById('logNote');
    var k3 = dk(), l3 = ensureLog(k3);
    l3.note = ni ? ni.value.slice(0, 500) : '';
    if (wi && wi.value) saveWeight(wi.value);
    saveState(); render(); toast('Log saved'); return;
  }
  if (act === 'add-photo') { var pi = document.getElementById('photoInput'); if (pi) pi.click(); return; }
  if (act === 'reset') {
    if (confirm('Delete all logs, weights and photos from this phone?')) {
      localStorage.removeItem(KEY); S = defaults(); TAB = 'today'; render(); toast('All data deleted');
    }
    return;
  }
});

function saveWeight(val) {
  var n = parseFloat(val);
  if (!val || isNaN(n) || n < 20 || n > 300) { toast('Enter a weight in kg'); return; }
  var k = dk(), first = Object.keys(S.weights).length === 0;
  S.weights[k] = Math.round(n * 10) / 10;
  if (first) addXp(4); else addXp(1);
  saveState(); render(); toast('Weight saved: ' + S.weights[k] + ' kg');
}

/* photo: resize to keep storage small */
var photoInput = document.getElementById('photoInput');
if (photoInput) {
  photoInput.addEventListener('change', function () {
    var f = photoInput.files && photoInput.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 800, w = img.width, h = img.height;
        if (w > h && w > max) { h = Math.round(h * max / w); w = max; }
        else if (h >= w && h > max) { w = Math.round(w * max / h); h = max; }
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        var data = c.toDataURL('image/jpeg', 0.72);
        var wk = isoWeek(dk());
        S.photos[wk] = data;
        var keys = Object.keys(S.photos).sort();
        while (keys.length > 12) { delete S.photos[keys.shift()]; }
        addXp(6); saveState(); render(); toast('Photo saved for ' + wk);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(f);
    photoInput.value = '';
  });
}

function boot() {
  var h = (location.hash || '').replace('#', '');
  if (['today', 'plan', 'log', 'progress'].indexOf(h) >= 0) TAB = h;
  if (!PLANS[S.plan]) S.plan = (S.place || 'home') + '-' + (S.level || 'beginner');
  render();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
}
boot();
