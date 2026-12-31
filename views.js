/* Fitness System v2 - screens. */
var TAB = 'today';
var TABS = [['today', 'Today'], ['plan', 'Plan'], ['log', 'Log'], ['progress', 'Progress'], ['help', 'Help']];

function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

var lastScreen = null;

function screenKey() { return S.onboarded ? (S.place ? 'app:' + TAB : 'place') : 'welcome'; }

function render() {
  var app = document.getElementById('app');
  var nav = document.getElementById('nav');
  var old = app.querySelector('.screen');
  var sy = old ? old.scrollTop : 0;
  var key = screenKey(), changed = key !== lastScreen;

  if (key === 'welcome' || key === 'place') {
    app.innerHTML = key === 'welcome' ? viewWelcome() : viewPlace();
    nav.innerHTML = ''; nav.style.display = 'none';
  } else {
    nav.style.display = '';
    var body = TAB === 'plan' ? viewPlan() : TAB === 'log' ? viewLog() : TAB === 'progress' ? viewProgress() : TAB === 'help' ? viewHelp() : viewToday();
    app.innerHTML = topBar() + '<div class="screen ' + (TAB === 'today' ? 'fit' : 'scroll') + '">' + body + '</div>';
    nav.innerHTML = navBar();
  }
  lastScreen = key;
  var ns = app.querySelector('.screen');
  if (ns && !changed) ns.scrollTop = sy;
  app.classList.remove('anim');
  void app.offsetWidth;
  app.classList.add('anim');
  if (typeof syncInstall === 'function') syncInstall();
}


function viewWelcome() {
  return '<div class="welcome">' +
    '<div class="wmark">FS</div>' +
    '<h1 class="wtitle">FITNESS<br>SYSTEM</h1>' +
    '<div class="wline"></div>' +
    '<p class="wby">Created by Soumyadeep Mal</p>' +
    '<button class="btn gold wbtn" data-act="start-app">Continue</button>' +
    '<button class="btn ghost winstall" data-act="install" hidden>Install app</button>' +
    '<p class="wsub winstallhint" hidden>Adds Fitness System to your home screen. Opens full screen, no browser bars.</p>' +
    '<p class="wtiny">Your data stays on this phone</p>' +
  '</div>';
}

function viewPlace() {
  return '<div class="welcome">' +
    '<div class="wmark">FS</div>' +
    '<h2 class="wtitle2">Where do you train?</h2>' +
    '<p class="wsub">You can change this later.</p>' +
    '<button class="placecard" data-act="pick-place" data-v="home">' +
      '<span class="pct">Home Workout</span><span class="pcs">No equipment, body weight and one bag</span></button>' +
    '<button class="placecard" data-act="pick-place" data-v="gym">' +
      '<span class="pct">Gym</span><span class="pcs">Machines, dumbbells and a barbell</span></button>' +
    '<p class="wtiny">Made by Soumyadeep Mal</p>' +
  '</div>';
}

function topBar() {
  return '<div class="topbar">' +
    '<div class="brandrow">' +
      '<div><div class="brand"><span class="logo">FS</span>Fitness System</div>' +
      '<div class="sub">Made by Soumyadeep Mal</div></div>' +
      '<div class="streakpill"><span class="klabel">Streak</span> ' + streak() + ' day' + (streak() === 1 ? '' : 's') + '</div>' +
    '</div>' +
    '<div class="seg">' +
      '<button data-act="place" data-v="home" class="' + (S.place === 'home' ? 'on' : '') + '">Home Workout</button>' +
      '<button data-act="place" data-v="gym" class="' + (S.place === 'gym' ? 'on' : '') + '">Gym</button>' +
    '</div>' +
  '</div>';
}

function navBar() {
  return '<div class="navinner">' + TABS.map(function (t) {
    return '<button class="navitem ' + (TAB === t[0] ? 'on' : '') + '" data-act="tab" data-v="' + t[0] + '">' + t[1] + '</button>';
  }).join('') + '</div>';
}

function exList(ex, doneArr) {
  return '<div class="exlist">' + ex.map(function (e, i) {
    var allDone = !!(doneArr && doneArr[i] && doneArr[i].length && doneArr[i].every(Boolean));
    return '<div class="ex" data-act="ex-open" data-i="' + i + '">' +
      '<div class="num">' + (i + 1) + '</div>' +
      '<div class="body"><div class="nm">' + esc(e.n) + '</div>' +
      '<div class="meta">' + esc(e.s) + ' · rest ' + esc(e.r) + '</div>' +
      '<div class="how">' + esc(e.how) + '</div></div>' +
      '<div class="chev">' + (allDone ? 'done' : 'how') + '</div>' +
    '</div>';
  }).join('') + '</div>';
}

function photoCard() {
  var k = dk(), wk = isoWeek(k), ph = S.photos[wk], done = weekComplete(k);
  if (ph) {
    return '<div class="card"><div class="spread"><h3 style="margin:0">Week photo</h3>' +
      '<span class="chip ' + (done ? 'gold' : '') + '">' + (done ? 'Week complete' : wk) + '</span></div>' +
      '<div class="photos"><div class="photo"><img src="' + ph + '" alt="This week"><div class="tag">' + wk + '</div></div></div>' +
      '<p class="muted" style="margin-top:8px">' + (done ? 'This week counts as complete.' : 'Do one workout this week to close it.') + '</p>' +
      '</div>';
  }
  return '<div class="card need">' +
    '<div class="spread"><h3 style="margin:0">Week photo needed</h3><span class="chip warn">Required</span></div>' +
    '<p class="muted">The week is not complete without one photo. Same light, same place, once a week.</p>' +
    '<div class="btns"><button class="btn gold" data-act="add-photo">Add this week photo</button></div></div>';
}

function weekStrip() {
  var k = dk(), out = '';
  for (var i = -3; i <= 3; i++) {
    var d = addDays(k, i), info = dayInfo(d), dn = isDone(d);
    var future = d > dk();
    var cls = dn ? 'dot done' : (info.type === 'rest' || future ? 'dot' : 'dot miss');
    var label = parseKey(d).toLocaleDateString('en-IN', { weekday: 'narrow' });
    out += '<div style="flex:1;text-align:center">' +
      '<div style="font-size:12px;color:var(--dim);margin-bottom:5px">' + label + '</div>' +
      '<div class="' + cls + '" style="margin:0 auto;width:11px;height:11px"></div></div>';
  }
  return '<div class="card tight weekstrip"><div class="spread" style="margin-bottom:6px"><h3 style="margin:0">This week</h3>' +
    '<span class="chip">' + (S.place === 'home' ? 'Home' : 'Gym') + '</span></div>' +
    '<div style="display:flex;align-items:center">' + out + '</div></div>';
}

function lastWeight() {
  var keys = Object.keys(S.weights).sort();
  return keys.length ? S.weights[keys[keys.length - 1]] : null;
}

function weightCard() {
  var k = dk(), w = S.weights[k];
  return '<div class="card"><h3>Weight today</h3>' +
    '<div class="inrow"><input type="number" id="weightInput" inputmode="decimal" step="0.1" placeholder="' + (lastWeight() || 60) + '" value="' + (w || '') + '">' +
    '<button class="btn sm gold" data-act="save-weight">Save</button></div>' +
    '<p class="muted" style="margin-top:8px">' + (w ? 'Saved today: ' + w + ' kg' : 'kg. One entry a day is enough.') + '</p></div>';
}

function musicBar() {
  return '<a class="musicbar" href="https://musicnest.me/" target="_blank" rel="noopener">' +
    '<span class="mnote">&#9834;</span><span class="mtext">Music</span>' +
    '<span class="mhint">Play while you train</span><span class="mgo">&#8599;</span></a>';
}

function shortSets(s) {
  var m = String(s).match(/(\d+)\s*sets?\s*[x\u00d7]\s*([0-9]+(?:\s*[-\u2013]\s*[0-9]+)?)/i);
  if (m) return m[1] + '\u00d7' + m[2].replace(/\s/g, '');
  return String(s).replace(/\s*sets?\s*/i, ' ').replace(/\s+/g, ' ').trim();
}

function quickChips() {
  var k = dk(), w = S.weights[k], ph = S.photos[isoWeek(k)];
  return '<div class="qrow">' +
    '<button class="qchip" data-act="weight-sheet"><span class="qk">Weight</span><span class="qv">' + (w ? w + ' kg' : 'Add today') + '</span></button>' +
    '<button class="qchip" data-act="photo-sheet"><span class="qk">Week photo</span><span class="qv">' + (ph ? 'Saved' : 'Needed') + '</span></button>' +
    '</div>';
}

function viewToday() {
  var k = dk(), info = dayInfo(k), done = isDone(k);
  var list = info.ex.length
    ? '<ul class="exnames">' + info.ex.map(function (e) {
        return '<li><span class="en">' + esc(e.n) + '</span><span class="es">' + esc(shortSets(e.s)) + '</span></li>';
      }).join('') + '</ul>'
    : '<p class="muted small" style="margin:8px 0 0">No exercises today. Walk, stretch, sleep well.</p>';
  var card = '<div class="card todaycard">' +
    '<div class="spread" style="margin-bottom:4px"><div style="min-width:0"><div class="klabel">' + prettyDay(k) + ' \u00b7 ' + esc(plan().name) + '</div>' +
    '<h2 style="margin:2px 0 0">' + esc(info.title) + '</h2></div>' + (done ? '<span class="chip gold">Done</span>' : '') + '</div>' +
    '<p class="muted small">' + esc(info.focus) + (info.min ? ' \u00b7 ' + info.min + ' min' : '') + '</p>' +
    list +
    '<div class="btns" style="margin-top:10px">' + (info.type === 'workout'
      ? '<button class="btn gold" data-act="start">' + (done ? 'Open workout' : 'Start workout') + '</button>'
      : '<button class="btn gold" data-act="quick-done">' + (done ? 'Done for today' : 'Mark today done') + '</button>') + '</div>' +
    '</div>';
  return musicBar() + card + weekStrip() + quickChips();
}

function viewPlan() {
  var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var order = [1, 2, 3, 4, 5, 6, 0], todayDow = dowOf(dk());
  var rows = order.map(function (d) {
    var info = plan().week[d], isToday = d === todayDow;
    var tag = info.type === 'workout' ? info.ex.length + ' moves' : (info.type === 'walk' ? 'Walk' : 'Rest');
    return '<button class="prow' + (isToday ? ' on' : '') + '" data-act="plan-day" data-v="' + d + '">' +
      '<span class="pdow">' + names[d].slice(0, 3) + '</span>' +
      '<span class="ptitle">' + esc(info.title) + (isToday ? ' <span class="ptoday">today</span>' : '') + '</span>' +
      '<span class="chip">' + tag + '</span></button>';
  }).join('');
  var diff = '<div class="seg">' +
    '<button data-act="diff" data-v="beginner" class="' + (S.diff !== 'intermediate' ? 'on' : '') + '">Beginner</button>' +
    '<button data-act="diff" data-v="intermediate" class="' + (S.diff === 'intermediate' ? 'on' : '') + '">Intermediate</button>' +
  '</div>';
  return '<div class="card planhead"><div class="spread" style="margin:0"><div style="min-width:0">' +
    '<h2 style="margin:0">' + esc(plan().name) + '</h2><p class="muted small">' + esc(plan().sub) + '</p></div>' +
    '<span class="chip gold">' + (plan().place === 'home' ? 'Home' : 'Gym') + '</span></div></div>' + diff +
    '<div class="plist">' + rows + '</div>' +
    '<p class="muted center" style="margin-top:8px">Tap a day to see the exercises.</p>';
}

function viewLog() {
  var k = dk(), l = logOf(k), w = S.weights[k];
  var form = '<div class="card"><div class="spread" style="margin-bottom:6px"><h2 style="margin:0">Today log</h2>' +
    '<span class="chip' + (isDone(k) ? ' gold' : '') + '">' + (isDone(k) ? 'Done' : 'Not yet') + '</span></div>' +
    '<label class="field">Weight (kg)</label>' +
    '<input type="number" id="logWeight" inputmode="decimal" step="0.1" value="' + (w || '') + '" placeholder="' + (lastWeight() || 60) + '">' +
    '<label class="field" style="margin-top:8px">Note (optional)</label>' +
    '<textarea id="logNote" class="xshort" placeholder="Felt strong today, squat 40 kg">' + (l && l.note ? esc(l.note) : '') + '</textarea>' +
    '<div class="btns"><button class="btn gold" data-act="save-log">Save log</button>' +
    '<button class="btn ghost" data-act="toggle-done">' + (isDone(k) ? 'Undo done' : 'Mark done') + '</button></div></div>';
  var hist = '';
  for (var i = 0; i < 7; i++) {
    var d = addDays(k, -i), info = dayInfo(d), done = isDone(d), wt = S.weights[d];
    var cls = done ? 'dot done' : (info.type === 'rest' ? 'dot' : 'dot miss');
    hist += '<div class="dayrow"><span class="' + cls + '"></span>' +
      '<span class="dname">' + prettyDay(d) + ' \u00b7 ' + esc(info.title) + '</span>' +
      '<span class="dmeta">' + (wt ? wt + ' kg' : '') + '</span></div>';
  }
  var hasHist = Object.keys(S.logs).some(function (kk) {
    var lg = S.logs[kk] || {};
    if (lg.done) return true;
    if (lg.note && String(lg.note).trim()) return true;
    return Object.keys(lg.sets || {}).some(function (i) { return (lg.sets[i] || []).some(Boolean); });
  });
  var histCard = hasHist
    ? '<div class="card"><div class="spread"><h3 style="margin:0">Last 7 days</h3>' +
      '<span class="chip">7 days</span></div>' + hist + '</div>'
    : '<div class="card"><p class="muted small" style="margin:0">Your last 7 days will appear here after your first log.</p></div>';
  return form + histCard;
}

function stat(v, k) { return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }

function viewProgress() {
  var total = Object.keys(S.logs).filter(function (k) { return S.logs[k].done; }).length;
  var wkeys = Object.keys(S.weights).sort();
  var first = wkeys.length ? S.weights[wkeys[0]] : null;
  var last = wkeys.length ? S.weights[wkeys[keys0(wkeys)]] : null;
  var diff = (first != null && last != null) ? (last - first) : 0;
  var weeks = 0, wk = weekStart(dk());
  for (var i = 0; i < 26; i++) { if (weekComplete(addDays(wk, -7 * i))) weeks++; }

  var rows = '', base = weekStart(dk());
  for (var j = 0; j < 4; j++) {
    var s0 = addDays(base, -7 * j), ph = weekPhoto(s0), wo = weekWorkouts(s0), ok = weekComplete(s0);
    rows += '<div class="dayrow"><span class="dot ' + (ok ? 'done' : (wo > 0 ? 'miss' : '')) + '"></span>' +
      '<span class="dname">Week of ' + parseKey(s0).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + '</span>' +
      '<span class="dmeta">' + wo + ' workout' + (wo === 1 ? '' : 's') + ' \u00b7 photo ' + (ph ? 'yes' : 'no') + '</span></div>';
  }

  var photos = Object.keys(S.photos).sort().slice(-9);
  var strip = photos.length
    ? '<div class="pstrip">' + photos.map(function (p) {
        return '<div class="pthumb"><img src="' + S.photos[p] + '" alt="' + p + '"><span>' + p.replace('-W', ' W') + '</span></div>';
      }).join('') + '</div>'
    : '<p class="muted">No photo yet. The week needs one.</p>';

  return '<div class="stats compact">' + stat(streak(), 'Day streak') + stat(total, 'Workouts done') +
    stat(weeks, 'Weeks complete') + stat((wkeys.length > 1 ? (diff > 0 ? '+' : '') + (Math.round(diff * 10) / 10) : '\u2014'), 'Weight change kg') + '</div>' +

    '<div class="card"><div class="spread"><h3 style="margin:0">Weeks</h3><span class="chip">last 4 weeks</span></div>' + rows +
    '</div>' +
    '<div class="card"><div class="spread"><h3 style="margin:0">Weight</h3>' +
    '<span class="chip">' + (wkeys.length ? wkeys.length + ' entries' : 'no entries') + '</span></div>' + weightChart(wkeys) + '</div>' +
    '<div class="card"><div class="spread"><h3 style="margin:0">Weekly photos</h3>' +
    '<div class="headbtns"><button class="btn sm gold" data-act="share-card">Share card</button>' +
    '<button class="btn sm ghost" data-act="photo-sheet">Add</button></div></div>' + strip + '</div>';
}

function keys0(a) { return a.length - 1; }

function weightChart(keys) {
  if (keys.length < 2) return '<p class="muted" style="margin-top:10px">Add your weight on 2 days to see the line.</p>';
  var pts = keys.slice(-10);
  var vals = pts.map(function (k) { return S.weights[k]; });
  var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
  if (max === min) max = min + 1;
  var W = 300, H = 110, pad = 12;
  var coords = vals.map(function (v, i) {
    var x = pad + (i * (W - pad * 2)) / (vals.length - 1);
    var y = H - pad - ((v - min) / (max - min)) * (H - pad * 2);
    return [x, y];
  });
  var line = coords.map(function (c) { return c[0].toFixed(1) + ',' + c[1].toFixed(1); }).join(' ');
  var dots = coords.map(function (c) { return '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="3" fill="#d4af37"/>'; }).join('');
  return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
    '<polyline points="' + line + '" fill="none" stroke="#d4af37" stroke-width="2" stroke-linejoin="round"/>' + dots + '</svg>' +
    '<div class="progtext"><span>first ' + vals[0] + ' kg</span><span>now ' + vals[vals.length - 1] + ' kg</span></div>';
}

function viewHelp() {
  return '<div class="card"><div class="spread" style="margin-bottom:4px"><h2 style="margin:0">Help</h2>' +
    '<span class="chip">goes to Soumyadeep Mal</span></div>' +
    '<p class="muted small">Write what is not working. It goes straight to Soumyadeep Mal by email. Name and email are optional.</p>' +
    '<label class="field" style="margin-top:8px">Your name (optional)</label>' +
    '<input type="text" id="helpName" placeholder="Your name">' +
    '<label class="field" style="margin-top:8px">Your email (optional)</label>' +
    '<input type="text" id="helpEmail" inputmode="email" placeholder="you@example.com">' +
    '<label class="field" style="margin-top:8px">Your problem</label>' +
    '<textarea id="helpMsg" class="short" placeholder="Write what is not working or what you need"></textarea>' +
    '<div class="btns"><button class="btn gold" data-act="send-help">Send</button>' +
    '<button class="btn ghost" data-act="mail-help">Email instead</button></div>' +
    '<p class="muted small" id="helpStatus" style="margin-top:8px"></p></div>' +
    '<div class="card tight"><div class="spread" style="margin:0"><p class="muted small" style="margin:0">Your data is on this phone only. No login, no account.</p>' +
    '<button class="btn sm ghost" data-act="reset">Delete data</button></div></div>';
}
