/* Fitness System - workout sheet and events. */
var WO = null, TIMER = null;

function setCount(e) {
  var m = /(\d+)\s*sets?/.exec(e.s);
  return m ? parseInt(m[1], 10) : 3;
}
function restSecs(e) {
  var m = /(\d+)/.exec(e.r);
  return m ? parseInt(m[1], 10) : 60;
}

function ensureLog(k) {
  if (!S.logs[k]) S.logs[k] = { done: false, sets: {}, note: '', place: S.place };
  if (!S.logs[k].sets) S.logs[k].sets = {};
  return S.logs[k];
}

function openWorkout() {
  var k = dk(), info = dayInfo(k), l = ensureLog(k);
  WO = { k: k, info: info, sets: l.sets };
  info.ex.forEach(function (e, i) {
    if (!WO.sets[i] || WO.sets[i].length !== setCount(e)) {
      var arr = WO.sets[i] || [];
      var n = setCount(e);
      while (arr.length < n) arr.push(false);
      arr.length = n;
      WO.sets[i] = arr;
    }
  });
  renderSheet();
}
function closeWorkout() { WO = null; stopTimer(); var s = document.getElementById('sheet'); if (s) s.remove(); render(); }

function renderSheet() {
  var s = document.getElementById('sheet');
  if (!s) { s = document.createElement('div'); s.id = 'sheet'; s.className = 'sheet'; document.body.appendChild(s); }
  var total = 0, done = 0;
  WO.info.ex.forEach(function (e, i) {
    WO.sets[i].forEach(function (v) { total++; if (v) done++; });
  });
  var pct = total ? Math.round((done / total) * 100) : 0;
  var html = '<div class="inner">' +
    '<div class="sheet-head"><div><div class="sub">' + esc(WO.info.focus) + '</div>' +
    '<h2 style="margin:2px 0 0">' + esc(WO.info.title) + '</h2></div>' +
    '<button class="closebtn" data-act="close">✕</button></div>' +
    '<div class="xpwrap" style="margin-bottom:14px"><div class="xpbar"><div class="xpfill" style="width:' + pct + '%"></div></div>' +
    '<div class="xptext"><span>' + done + ' of ' + total + ' sets</span><span>' + pct + '%</span></div></div>' +
    WO.info.ex.map(function (e, i) {
      return '<div class="card"><div class="row"><div><div class="nm" style="font-weight:700">' + esc(e.n) + '</div>' +
        '<div class="meta" style="color:var(--dim);font-size:12.5px">' + esc(e.s) + ' · rest ' + esc(e.r) + '</div></div></div>' +
        '<p class="muted" style="font-size:12px;margin:6px 0 4px">' + esc(e.how) + '</p>' +
        WO.sets[i].map(function (v, j) {
          return '<div class="setrow"><span class="st">Set ' + (j + 1) + '</span>' +
            '<span class="setbox ' + (v ? 'on' : '') + '" data-act="set" data-i="' + i + '" data-j="' + j + '">✓</span></div>';
        }).join('') + '</div>';
    }).join('') +
    '<div class="restbar" id="restbar"><div><div class="lbl">Rest</div><div class="t" id="restT">0:00</div></div>' +
    '<button class="btn sm ghost" data-act="stop-rest">Stop</button></div>' +
    '<div class="btns" style="margin-top:16px"><button class="btn alt" data-act="finish">Finish workout ✅</button></div>' +
    '</div>';
  s.innerHTML = html;
}

function toggleSet(i, j) {
  var arr = WO.sets[i];
  arr[j] = !arr[j];
  var k = WO.k, l = ensureLog(k);
  l.sets = WO.sets;
  if (arr[j]) startTimer(restSecs(WO.info.ex[i]));
  saveState();
  renderSheet();
  if (arr[j]) renderRest();
}

function startTimer(secs) {
  stopTimer();
  TIMER = { left: secs };
  TIMER.id = setInterval(function () {
    TIMER.left--;
    if (TIMER.left <= 0) { stopTimer(); renderRest(); toast('Rest over. Next set.'); return; }
    renderRest();
  }, 1000);
}
function stopTimer() { if (TIMER && TIMER.id) clearInterval(TIMER.id); TIMER = null; renderRest(); }
function renderRest() {
  var bar = document.getElementById('restbar'), t = document.getElementById('restT');
  if (!bar) return;
  if (!TIMER) { bar.classList.remove('on'); return; }
  bar.classList.add('on');
  var m = Math.floor(TIMER.left / 60), s = TIMER.left % 60;
  t.textContent = m + ':' + pad(s);
}

function finishWorkout() {
  var k = WO.k, l = ensureLog(k);
  var any = Object.keys(l.sets).some(function (i) { return l.sets[i].some(Boolean); });
  l.done = true; l.date = k; l.place = S.place;
  if (!l.xpGiven) { l.xpGiven = true; addXp(12); }
  saveState();
  closeWorkout();
  toast(any ? 'Workout saved. +12 XP' : 'Marked done. +12 XP');
}
