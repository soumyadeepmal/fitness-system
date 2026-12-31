/* Fitness System v2 - workout sheet, rest timer, Done. */
var WO = null, TIMER = null;

function setCount(e) { var m = /(\d+)\s*sets?/.exec(e.s); return m ? parseInt(m[1], 10) : 3; }
function restSecs(e) { var m = /(\d+)/.exec(e.r); return m ? parseInt(m[1], 10) : 60; }

function ensureLog(k) {
  if (!S.logs[k]) S.logs[k] = { done: false, sets: {}, note: '', place: S.place };
  if (!S.logs[k].sets) S.logs[k].sets = {};
  return S.logs[k];
}

function openSheet(html) {
  var s = document.getElementById('sheet');
  if (!s) { s = document.createElement('div'); s.id = 'sheet'; s.className = 'sheet'; document.body.appendChild(s); }
  s.innerHTML = '<div class="inner">' + html + '</div>';
  s.scrollTop = 0;
}

function closeSheet() {
  var s = document.getElementById('sheet');
  if (s) s.remove();
}

function sheetHead(title, sub) {
  return '<div class="sheet-head"><div><div class="sub">' + esc(sub) + '</div>' +
    '<h2 style="margin:2px 0 0">' + esc(title) + '</h2></div>' +
    '<button class="closebtn" data-act="close">Close</button></div>';
}

function openDaySheet(dow) {
  var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var info = plan().week[dow];
  var body = info.ex.length
    ? exList(info.ex)
    : '<p class="muted">' + (info.type === 'walk' ? 'Walk day. Keep it easy.' : 'Rest day. Sleep and food.') + '</p>';
  openSheet(sheetHead(info.title, names[dow]) +
    '<div class="card"><p class="muted">' + esc(info.focus) + (info.min ? ' \u00b7 ' + info.min + ' min' : '') + '</p>' +
    '<div class="chips"><span class="chip">' + (info.type === 'workout' ? 'Workout' : (info.type === 'walk' ? 'Walk' : 'Rest')) + '</span>' +
    '<span class="chip">' + esc(plan().name) + '</span></div></div>' +
    '<div class="card">' + body + '<p class="muted small" style="margin-top:8px">Tap an exercise to see how to do it.</p></div>');
}

function openWeightSheet() {
  var k = dk(), w = S.weights[k];
  openSheet(sheetHead('Weight', 'Today') +
    '<div class="card"><label class="field">Weight in kg</label>' +
    '<div class="inrow"><input type="number" id="weightInput" inputmode="decimal" step="0.1" placeholder="' + (lastWeight() || 60) + '" value="' + (w || '') + '">' +
    '<button class="btn sm gold" data-act="save-weight">Save</button></div>' +
    '<p class="muted" style="margin-top:8px">' + (w ? 'Saved today: ' + w + ' kg' : 'One entry a day is enough.') + '</p></div>' +
    '<p class="muted center">Your weight line shows in Progress.</p>');
}

function openPhotoSheet() {
  var k = dk(), wk = isoWeek(k), ph = S.photos[wk], done = weekComplete(k);
  openSheet(sheetHead('Week photo', wk) +
    '<div class="card">' +
    (ph ? '<div class="photos" style="grid-template-columns:repeat(2,1fr);margin-bottom:10px"><div class="photo"><img src="' + ph + '" alt="This week"><div class="tag">' + wk + '</div></div></div>' : '') +
    '<p class="muted">The week is not complete without one photo. Same light, same place, once a week.</p>' +
    '<div class="btns"><button class="btn gold" data-act="add-photo">' + (ph ? 'Replace this week photo' : 'Add this week photo') + '</button></div>' +
    '<p class="muted" style="margin-top:8px">' + (done ? 'This week counts as complete.' : 'Do one workout this week to close it.') + '</p></div>');
}

function openWorkout() {
  var k = dk(), info = dayInfo(k), l = ensureLog(k);
  WO = { k: k, info: info, sets: l.sets };
  info.ex.forEach(function (e, i) {
    var n = setCount(e), arr = WO.sets[i] || [];
    while (arr.length < n) arr.push(false);
    arr.length = n;
    WO.sets[i] = arr;
  });
  renderSheet();
}

function closeWorkout() {
  WO = null; stopTimer();
  var s = document.getElementById('sheet');
  if (s) s.remove();
  render();
}

function renderSheet() {
  var s = document.getElementById('sheet');
  if (!s) { s = document.createElement('div'); s.id = 'sheet'; s.className = 'sheet'; document.body.appendChild(s); }
  var total = 0, done = 0;
  WO.info.ex.forEach(function (e, i) { WO.sets[i].forEach(function (v) { total++; if (v) done++; }); });
  var pct = total ? Math.round((done / total) * 100) : 0;
  s.innerHTML = '<div class="inner">' +
    '<div class="sheet-head"><div><div class="sub">' + esc(WO.info.focus) + '</div>' +
    '<h2 style="margin:2px 0 0">' + esc(WO.info.title) + '</h2></div>' +
    '<button class="closebtn" data-act="close">Close</button></div>' +
    '<div class="progwrap" style="margin-bottom:14px"><div class="progbar"><div class="progfill" style="width:' + pct + '%"></div></div>' +
    '<div class="progtext"><span>' + done + ' of ' + total + ' sets</span><span>' + pct + '%</span></div></div>' +
    '<div class="musicrow"><a class="btn sm ghost music" href="https://musicnest.me/" target="_blank" rel="noopener">Music</a>' +
    '<span class="muted" style="font-size:12px">Play music while you train</span></div>' +
    WO.info.ex.map(function (e, i) {
      return '<div class="card"><div class="nm" style="font-weight:700">' + esc(e.n) + '</div>' +
        '<div class="meta" style="color:var(--dim);font-size:12.5px">' + esc(e.s) + ' · rest ' + esc(e.r) + '</div>' +
        '<p class="muted" style="font-size:12px;margin:6px 0 4px">' + esc(e.how) + '</p>' +
        WO.sets[i].map(function (v, j) {
          return '<div class="setrow"><span class="st">Set ' + (j + 1) + '</span>' +
            '<span class="setbox ' + (v ? 'on' : '') + '" data-act="set" data-i="' + i + '" data-j="' + j + '">' + (v ? '✓' : '') + '</span></div>';
        }).join('') + '</div>';
    }).join('') +
    '<div class="restbar" id="restbar"><div><div class="lbl">Rest</div><div class="t" id="restT">0:00</div></div>' +
    '<button class="btn sm ghost" data-act="stop-rest">Stop</button></div>' +
    '<div class="btns" style="margin-top:18px"><button class="btn gold big" data-act="finish">Done</button></div>' +
    '<p class="muted center" style="margin-top:8px">Tap Done when you finish the workout.</p>' +
    '</div>';
}

function toggleSet(i, j) {
  var arr = WO.sets[i];
  arr[j] = !arr[j];
  ensureLog(WO.k).sets = WO.sets;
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
    if (TIMER.left <= 0) { stopTimer(); toast('Rest over. Next set.'); return; }
    renderRest();
  }, 1000);
}
function stopTimer() { if (TIMER && TIMER.id) clearInterval(TIMER.id); TIMER = null; renderRest(); }
function renderRest() {
  var bar = document.getElementById('restbar'), t = document.getElementById('restT');
  if (!bar) return;
  if (!TIMER) { bar.classList.remove('on'); return; }
  bar.classList.add('on');
  t.textContent = Math.floor(TIMER.left / 60) + ':' + pad(TIMER.left % 60);
}

function finishWorkout() {
  var k = WO.k, l = ensureLog(k);
  l.done = true; l.date = k; l.place = S.place;
  saveState();
  var needPhoto = !weekPhoto(k);
  closeWorkout();
  if (needPhoto) toast('Workout done. Add this week photo to close the week.');
  else toast('Workout done. Week complete.');
}
