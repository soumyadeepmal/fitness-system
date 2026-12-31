/* Fitness System v2 - events, photo, help mail, start. */
var HELP_ENDPOINT = 'https://formsubmit.co/ajax/soumyadeepmal960@gmail.com';
var installPrompt = null;

/* Install to home screen: only shown when this browser offers it */
function syncInstall() {
  var show = !!installPrompt;
  var btn = document.querySelector('[data-act="install"]');
  var hint = document.querySelector('.winstallhint');
  if (btn) btn.hidden = !show;
  if (hint) hint.hidden = !show;
}
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault();
  installPrompt = e;
  syncInstall();
});
window.addEventListener('appinstalled', function () {
  installPrompt = null;
  syncInstall();
  toast('Fitness System added to your home screen');
});

document.addEventListener('click', function (ev) {
  var el = ev.target.closest('[data-act]');
  if (!el) return;
  var act = el.getAttribute('data-act'), v = el.getAttribute('data-v');

  if (act === 'start-app') { S.onboarded = true; saveState(); render(); return; }
  if (act === 'pick-place') {
    S.place = v; S.diff = S.diff || 'beginner'; S.plan = v + '-' + S.diff; saveState(); TAB = 'today'; render(); return;
  }
  if (act === 'tab') { TAB = v; render(); return; }
  if (act === 'place') { S.place = v; S.plan = v + '-' + (S.diff || 'beginner'); saveState(); render(); return; }
  if (act === 'diff') { S.diff = v; S.plan = S.place + '-' + v; saveState(); render(); return; }
  if (act === 'start') { openWorkout(); return; }
  if (act === 'close') { if (WO) closeWorkout(); else closeSheet(); return; }
  if (act === 'weight-sheet') { openWeightSheet(); return; }
  if (act === 'plan-day') { openDaySheet(+v); return; }
  if (act === 'photo-sheet') { openPhotoSheet(); return; }
  if (act === 'share-card') { openShareSheet(); return; }
  if (act === 'do-share') { doShareCard(); return; }
  if (act === 'set') { toggleSet(+el.getAttribute('data-i'), +el.getAttribute('data-j')); return; }
  if (act === 'stop-rest') { stopTimer(); return; }
  if (act === 'finish') { finishWorkout(); return; }
  if (act === 'ex-open') { el.classList.toggle('open'); return; }

  if (act === 'quick-done' || act === 'toggle-done') {
    var k = dk(), l = ensureLog(k);
    l.done = !l.done; l.date = k;
    saveState(); render();
    toast(l.done ? 'Marked done' : 'Undone');
    return;
  }
  if (act === 'save-weight') { var inp = document.getElementById('weightInput'); saveWeight(inp && inp.value); return; }
  if (act === 'save-log') {
    var wi = document.getElementById('logWeight'), ni = document.getElementById('logNote');
    var k3 = dk(), l3 = ensureLog(k3);
    l3.note = ni ? ni.value.slice(0, 500) : '';
    if (wi && wi.value) saveWeight(wi.value);
    saveState(); render(); toast('Log saved'); return;
  }
  if (act === 'install') {
    if (!installPrompt) { toast('Open your browser menu and tap Add to home screen'); return; }
    installPrompt.prompt();
    installPrompt.userChoice.then(function (c) {
      if (c && c.outcome === 'accepted') { installPrompt = null; syncInstall(); toast('Added to home screen'); }
    }).catch(function () {});
    return;
  }
  if (act === 'add-photo') { var pi = document.getElementById('photoInput'); if (pi) pi.click(); return; }
  if (act === 'send-help') { sendHelp(); return; }
  if (act === 'mail-help') {
    var n0 = (document.getElementById('helpName') || {}).value || '';
    var e0 = (document.getElementById('helpEmail') || {}).value || '';
    var m0 = (document.getElementById('helpMsg') || {}).value || '';
    if (!m0.trim()) { toast('Write your problem first'); return; }
    var body = m0 + '\n\nFrom: ' + (n0 || 'Fitness System user') + (e0 ? ' (' + e0 + ')' : '');
    window.location.href = 'mailto:soumyadeepmal960@gmail.com?subject=' + encodeURIComponent('Fitness System help') + '&body=' + encodeURIComponent(body);
    return;
  }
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
  S.weights[dk()] = Math.round(n * 10) / 10;
  saveState(); closeSheet(); render(); toast('Weight saved: ' + S.weights[dk()] + ' kg');
}

function sendHelp() {
  var nameEl = document.getElementById('helpName'), mailEl = document.getElementById('helpEmail'),
      msgEl = document.getElementById('helpMsg'), st = document.getElementById('helpStatus');
  var msg = msgEl ? msgEl.value.trim() : '';
  if (!msg) { toast('Write your problem first'); if (msgEl) msgEl.focus(); return; }
  if (st) st.textContent = 'Sending...';
  fetch(HELP_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      _subject: 'Fitness System help',
      _template: 'table',
      _captcha: 'false',
      Name: nameEl ? nameEl.value.trim() : '',
      Email: mailEl ? mailEl.value.trim() : '',
      Problem: msg,
      From: 'Fitness System app'
    })
  }).then(function (r) { return r.json(); }).then(function () {
    if (st) st.textContent = 'Sent. Soumyadeep Mal will get it by email.';
    if (msgEl) msgEl.value = '';
    toast('Message sent');
  }).catch(function () {
    if (st) st.textContent = 'Could not send. Check your internet and try again.';
    toast('Could not send. Try again.');
  });
}

/* photo: resize small so storage stays light */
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
        saveState(); closeSheet(); render();
        toast(weekComplete(dk()) ? 'Photo saved. Week complete.' : 'Photo saved.');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(f);
    photoInput.value = '';
  });
}

/* swipe left/right between the five tabs */
var swipeX = 0, swipeY = 0, swipeOn = false;
document.addEventListener('touchstart', function (e) {
  if (e.touches.length !== 1) { swipeOn = false; return; }
  swipeX = e.touches[0].clientX; swipeY = e.touches[0].clientY; swipeOn = true;
}, { passive: true });
document.addEventListener('touchend', function (e) {
  if (!swipeOn) return;
  swipeOn = false;
  if (!S.onboarded || !S.place) return;
  if (document.getElementById('sheet')) return;
  var t = e.changedTouches[0];
  var dx = t.clientX - swipeX, dy = t.clientY - swipeY;
  if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  var i = TABS.map(function (x) { return x[0]; }).indexOf(TAB);
  var j = i + (dx < 0 ? 1 : -1);
  if (j < 0 || j >= TABS.length) return;
  TAB = TABS[j][0];
  render();
}, { passive: true });

function boot() {
  var h = (location.hash || '').replace('#', '');
  if (TABS.some(function (t) { return t[0] === h; })) TAB = h;
  S.diff = S.diff || 'beginner';
  if (!PLANS[S.plan]) S.plan = (S.place || 'home') + '-' + S.diff;
  render();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
}
boot();
