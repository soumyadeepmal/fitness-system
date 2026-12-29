/* Fitness System - screens. */
var TAB = 'today';

function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

function render() {
  var app = document.getElementById('app');
  var body = '';
  if (TAB === 'today') body = viewToday();
  else if (TAB === 'plan') body = viewPlan();
  else if (TAB === 'log') body = viewLog();
  else body = viewProgress();
  app.innerHTML = topBar() + body + '<div class="navpad"></div>';
  document.getElementById('nav').innerHTML = navBar();
  window.scrollTo(0, 0);
}

function topBar() {
  var st = streak(), lv = levelInfo();
  return '<div class="topbar">' +
    '<div class="brandrow">' +
      '<div><div class="brand"><span class="logo">FS</span>Fitness System</div>' +
      '<div class="sub">Made by Soumyadeep</div></div>' +
      '<div class="streakpill"><span class="klabel">Streak</span> ' + st + ' day' + (st === 1 ? '' : 's') + '</div>' +
    '</div>' +
    '<div class="seg">' +
      '<button data-act="place" data-v="home" class="' + (S.place === 'home' ? 'on' : '') + '">Home</button>' +
      '<button data-act="place" data-v="gym" class="' + (S.place === 'gym' ? 'on' : '') + '">Gym</button>' +
    '</div>' +
  '</div>';
}

function navBar() {
  var items = [['today', '🏠', 'Today'], ['plan', '📋', 'Plan'], ['log', '✍️', 'Log'], ['progress', '📈', 'Progress']];
  return '<div class="navinner">' + items.map(function (it) {
    return '<button class="navitem ' + (TAB === it[0] ? 'on' : '') + '" data-act="tab" data-v="' + it[0] + '">' +
      '<span class="ic">' + it[1] + '</span><span>' + it[2] + '</span></button>';
  }).join('') + '</div>';
}

function xpCard() {
  var lv = levelInfo();
  return '<div class="card">' +
    '<div class="spread"><div><h2>Level ' + lv.n + ' · ' + lv.name + '</h2>' +
    '<p class="muted">' + lv.xp + ' XP' + (lv.next ? ' · ' + lv.toNext + ' XP to ' + lv.next.name : ' · top level') + '</p></div>' +
    '<div class="chip accent nowrap">' + plan().name + '</div></div>' +
    '<div class="xpwrap"><div class="xpbar"><div class="xpfill" style="width:' + lv.pct + '%"></div></div></div>' +
  '</div>';
}

function weightCard() {
  var k = dk(), w = S.weights[k];
  return '<div class="card">' +
    '<h3>Weight today</h3>' +
    '<div class="inrow">' +
      '<input type="number" id="weightInput" inputmode="decimal" step="0.1" placeholder="' + (lastWeight() || 60) + '" value="' + (w || '') + '">' +
      '<button class="btn sm" data-act="save-weight">Save</button>' +
    '</div>' +
    '<p class="muted" style="margin-top:8px">' + (w ? 'Saved today: ' + w + ' kg' : 'kg. One entry a day is enough.') + '</p>' +
  '</div>';
}

function lastWeight() {
  var keys = Object.keys(S.weights).sort();
  return keys.length ? S.weights[keys[keys.length - 1]] : null;
}

function photoCard() {
  var wk = isoWeek(dk());
  if (S.photos[wk]) {
    return '<div class="card"><div class="spread"><h3 style="margin:0">This week photo</h3>' +
      '<span class="chip accent">' + wk + '</span></div>' +
      '<div class="photos"><div class="photo"><img src="' + S.photos[wk] + '" alt="This week"><div class="tag">' + wk + '</div></div></div>' +
      '</div>';
  }
  return '<div class="card"><h3>This week photo</h3>' +
    '<p class="muted">One photo a week is enough. Same light, same place, so you can see the change.</p>' +
    '<div class="btns"><button class="btn ghost" data-act="add-photo">📷 Add this week photo</button></div></div>';
}

function exList(ex, doneArr) {
  return '<div class="exlist">' + ex.map(function (e, i) {
    var on = doneArr && doneArr[i];
    return '<div class="ex" data-act="ex-open" data-i="' + i + '">' +
      '<div class="num">' + (i + 1) + '</div>' +
      '<div class="body"><div class="nm">' + esc(e.n) + '</div>' +
      '<div class="meta">' + esc(e.s) + ' · rest ' + esc(e.r) + '</div>' +
      '<div class="how">' + esc(e.how) + '</div></div>' +
      (on ? '<div class="chev">✅</div>' : '<div class="chev">tap</div>') +
    '</div>';
  }).join('') + '</div>';
}

function viewToday() {
  var k = dk(), info = dayInfo(k), l = logOf(k), done = isDone(k);
  var head = '<div class="card">' +
    '<div class="spread"><div><h3 style="margin:0">' + prettyDay(k) + ' · ' + plan().name + '</h3>' +
    '<h2>' + esc(info.title) + '</h2></div>' +
    (done ? '<div class="chip accent">Done ✅</div>' : '') + '</div>' +
    '<p class="muted">' + esc(info.focus) + (info.min ? ' · about ' + info.min + ' min' : '') + '</p>' +
    (info.ex.length ? exList(info.ex, l && l.sets) : '<p class="muted" style="margin-top:10px">No exercises today. Walk, stretch, sleep well.</p>') +
    '<div class="btns">' +
      (info.type === 'workout'
        ? '<button class="btn" data-act="start">' + (done ? 'Open workout' : 'Start workout') + '</button>'
        : '<button class="btn alt" data-act="quick-done">' + (done ? 'Done for today ✅' : 'Mark today done') + '</button>') +
    '</div>' +
  '</div>';
  var week = weekStrip();
  return head + xpCard() + week + weightCard() + photoCard() +
    '<p class="muted center" style="margin-top:14px">' + esc(plan().tip) + '</p>';
}

function weekStrip() {
  var k = dk(), out = '';
  for (var i = -3; i <= 3; i++) {
    var d = addDays(k, i), info = dayInfo(d), dn = isDone(d);
    var cls = dn ? 'dot done' : (info.type === 'rest' ? 'dot' : 'dot miss');
    var label = parseKey(d).toLocaleDateString('en-IN', { weekday: 'narrow' });
    out += '<div style="flex:1;text-align:center">' +
      '<div style="font-size:10.5px;color:var(--dim);margin-bottom:5px">' + label + '</div>' +
      '<div class="' + cls + '" style="margin:0 auto;width:11px;height:11px"></div></div>';
  }
  return '<div class="card tight"><div class="spread" style="margin-bottom:8px"><h3 style="margin:0">This week</h3>' +
    '<span class="chip">' + (S.place === 'home' ? 'Home' : 'Gym') + '</span></div>' +
    '<div style="display:flex;align-items:center">' + out + '</div></div>';
}

function viewPlan() {
  var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var order = [1, 2, 3, 4, 5, 6, 0], todayDow = dowOf(dk());
  var lv = '<div class="seg">' +
    '<button data-act="level" data-v="beginner" class="' + (S.level === 'beginner' ? 'on' : '') + '">Beginner</button>' +
    '<button data-act="level" data-v="intermediate" class="' + (S.level === 'intermediate' ? 'on' : '') + '">Intermediate</button>' +
  '</div>';
  var rows = order.map(function (d) {
    var info = plan().week[d];
    var isToday = d === todayDow;
    return '<div class="card tight" style="border-color:' + (isToday ? 'rgba(53,196,255,.45)' : 'var(--line)') + '">' +
      '<div class="spread" style="margin:0"><div><h3 style="margin:0">' + names[d] + (isToday ? ' · today' : '') + '</h3>' +
      '<div style="font-weight:700;font-size:14.5px">' + esc(info.title) + '</div>' +
      '<p class="muted">' + esc(info.focus) + (info.min ? ' · ' + info.min + ' min' : '') + '</p></div>' +
      '<span class="chip">' + (info.type === 'workout' ? 'Workout' : info.type === 'walk' ? 'Walk' : 'Rest') + '</span></div>' +
      (info.ex.length ? exList(info.ex) : '') + '</div>';
  }).join('');
  return '<div class="card"><h2>' + plan().name + '</h2><p class="muted">' + plan().sub + '</p>' +
    '<div class="chips"><span class="chip accent">' + (plan().place === 'home' ? 'Home plan' : 'Gym plan') + '</span>' +
    '<span class="chip">' + plan().level + '</span></div></div>' +
    lv + rows +
    '<p class="muted center">Changing plan keeps all your logs. Tap an exercise to see how to do it.</p>';
}

function viewLog() {
  var k = dk(), l = logOf(k), w = S.weights[k];
  var form = '<div class="card"><h2>Today log</h2>' +
    '<label class="field">Weight (kg)</label>' +
    '<input type="number" id="logWeight" inputmode="decimal" step="0.1" value="' + (w || '') + '" placeholder="' + (lastWeight() || 60) + '">' +
    '<label class="field" style="margin-top:12px">Note (optional)</label>' +
    '<textarea id="logNote" placeholder="Felt strong today, squat 40 kg">' + (l && l.note ? esc(l.note) : '') + '</textarea>' +
    '<div class="btns">' +
      '<button class="btn" data-act="save-log">Save log</button>' +
      '<button class="btn ghost" data-act="toggle-done">' + (isDone(k) ? 'Undo done' : 'Mark done') + '</button>' +
    '</div></div>';
  var hist = '', cnt = 0;
  for (var i = 0; i < 14; i++) {
    var d = addDays(k, -i), info = dayInfo(d), done = isDone(d), wt = S.weights[d];
    var cls = done ? 'dot done' : (info.type === 'rest' ? 'dot' : 'dot miss');
    hist += '<div class="dayrow"><span class="' + cls + '"></span>' +
      '<span class="dname">' + prettyDay(d) + ' · ' + esc(info.title) + '</span>' +
      '<span class="dmeta">' + (wt ? wt + ' kg' : '') + '</span></div>';
    cnt++;
  }
  return form + '<div class="card"><div class="spread"><h3 style="margin:0">Last 14 days</h3>' +
    '<span class="chip">' + cnt + ' days</span></div>' + hist + '</div>';
}

function viewProgress() {
  var total = Object.keys(S.logs).filter(function (k) { return S.logs[k].done; }).length;
  var wkeys = Object.keys(S.weights).sort();
  var first = wkeys.length ? S.weights[wkeys[0]] : null;
  var last = wkeys.length ? S.weights[wkeys[wkeys.length - 1]] : null;
  var diff = (first != null && last != null) ? (last - first) : 0;
  var thisWeek = 0, k0 = dk();
  for (var i = 0; i < 7; i++) if (isDone(addDays(k0, -i))) thisWeek++;
  var stats = '<div class="stats">' +
    stat(streak(), 'Day streak') + stat(total, 'Workouts done') +
    stat(thisWeek, 'This week') + stat((diff > 0 ? '+' : '') + (Math.round(diff * 10) / 10), 'Weight change kg') +
  '</div>';
  var photos = Object.keys(S.photos).sort().slice(-9);
  var photoGrid = photos.length
    ? '<div class="photos">' + photos.map(function (wk) {
        return '<div class="photo"><img src="' + S.photos[wk] + '" alt="' + wk + '"><div class="tag">' + wk.replace('-W', ' W') + '</div></div>';
      }).join('') + '</div>'
    : '<p class="muted">No photo yet. Add one a week, same light, same place.</p>';
  return '<h2 style="margin:4px 0 12px">Progress</h2>' + stats +
    '<div class="card"><div class="spread"><h3 style="margin:0">Weight</h3>' +
    '<span class="chip">' + (wkeys.length ? wkeys.length + ' entries' : 'no entries') + '</span></div>' +
    weightChart(wkeys) + '</div>' +
    '<div class="card"><div class="spread"><h3 style="margin:0">Weekly photos</h3>' +
    '<button class="btn sm ghost" data-act="add-photo">Add</button></div>' + photoGrid + '</div>' +
    '<div class="card"><h3>Data</h3><p class="muted">Everything is saved on this phone only. No account, no server, no ads.</p>' +
    '<div class="btns"><button class="btn ghost" data-act="reset">Delete all data</button></div></div>';
}

function stat(v, k) {
  return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>';
}

function weightChart(keys) {
  if (keys.length < 2) return '<p class="muted" style="margin-top:10px">Add your weight on 2 days to see the line.</p>';
  var pts = keys.slice(-10);
  var vals = pts.map(function (k) { return S.weights[k]; });
  var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
  if (max === min) { max = min + 1; }
  var W = 300, H = 110, pad = 12;
  var coords = vals.map(function (v, i) {
    var x = pad + (i * (W - pad * 2)) / (vals.length - 1);
    var y = H - pad - ((v - min) / (max - min)) * (H - pad * 2);
    return [x, y];
  });
  var line = coords.map(function (c) { return c[0].toFixed(1) + ',' + c[1].toFixed(1); }).join(' ');
  var dots = coords.map(function (c) { return '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="3" fill="#35c4ff"/>'; }).join('');
  return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
    '<polyline points="' + line + '" fill="none" stroke="#35c4ff" stroke-width="2" stroke-linejoin="round"/>' + dots + '</svg>' +
    '<div class="xptext"><span>first ' + vals[0] + ' kg</span><span>now ' + vals[vals.length - 1] + ' kg</span></div>';
}
