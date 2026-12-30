/* Fitness System v2 - screens. */
var TAB = 'today';
var TABS = [['today', 'Today'], ['plan', 'Plan'], ['log', 'Log'], ['progress', 'Progress'], ['help', 'Help']];

function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

var lastScreen = null;

function screenKey() { return S.onboarded ? (S.place ? 'app:' + TAB : 'place') : 'welcome'; }

function render() {
  var app = document.getElementById('app');
  var nav = document.getElementById('nav');
  var foot = document.querySelector('.sitefoot');
  var y = window.scrollY || 0;
  var key = screenKey(), changed = key !== lastScreen;

  if (key === 'welcome' || key === 'place') {
    app.innerHTML = key === 'welcome' ? viewWelcome() : viewPlace();
    nav.innerHTML = ''; nav.style.display = 'none';
    if (foot) foot.style.display = 'none';
  } else {
    nav.style.display = '';
    if (foot) foot.style.display = '';
    var body = TAB === 'plan' ? viewPlan() : TAB === 'log' ? viewLog() : TAB === 'progress' ? viewProgress() : TAB === 'help' ? viewHelp() : viewToday();
    app.innerHTML = topBar() + body + '<div class="navpad"></div>';
    nav.innerHTML = navBar();
  }
  lastScreen = key;
  window.scrollTo(0, changed ? 0 : y);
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
    '<p class="wtiny">Made by Soumyadeep Mal</p>' +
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
      '<div style="font-size:10.5px;color:var(--dim);margin-bottom:5px">' + label + '</div>' +
      '<div class="' + cls + '" style="margin:0 auto;width:11px;height:11px"></div></div>';
  }
  return '<div class="card tight"><div class="spread" style="margin-bottom:8px"><h3 style="margin:0">This week</h3>' +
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

function viewToday() {
  var k = dk(), info = dayInfo(k), l = logOf(k), done = isDone(k);
  var main = musicBar() + '<div class="card">' +
    '<div class="spread"><div><h3 style="margin:0">' + prettyDay(k) + ' · ' + plan().name + '</h3>' +
    '<h2>' + esc(info.title) + '</h2></div>' + (done ? '<div class="chip gold">Done</div>' : '') + '</div>' +
    '<p class="muted">' + esc(info.focus) + (info.min ? ' · about ' + info.min + ' min' : '') + '</p>' +
    (info.ex.length ? exList(info.ex, l && l.sets) : '<p class="muted" style="margin-top:10px">No exercises today. Walk, stretch, sleep well.</p>') +
    '<div class="btns">' + (info.type === 'workout'
      ? '<button class="btn gold" data-act="start">' + (done ? 'Open workout' : 'Start workout') + '</button>'
      : '<button class="btn gold" data-act="quick-done">' + (done ? 'Done for today' : 'Mark today done') + '</button>') + '</div>' +
  '</div>';
  var side = weekStrip() + photoCard() + weightCard();
  return '<div class="grid2"><div class="col">' + main + '</div><div class="col">' + side + '</div></div>' +
    '<p class="muted center" style="margin-top:14px">' + esc(plan().tip) + '</p>';
}

function viewPlan() {
  var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var order = [1, 2, 3, 4, 5, 6, 0], todayDow = dowOf(dk());
  var rows = order.map(function (d) {
    var info = plan().week[d], isToday = d === todayDow;
    return '<div class="card tight" style="border-color:' + (isToday ? 'rgba(212,175,55,.55)' : 'var(--line)') + '">' +
      '<div class="spread" style="margin:0"><div><h3 style="margin:0">' + names[d] + (isToday ? ' · today' : '') + '</h3>' +
      '<div style="font-weight:700;font-size:14.5px">' + esc(info.title) + '</div>' +
      '<p class="muted">' + esc(info.focus) + (info.min ? ' · ' + info.min + ' min' : '') + '</p></div>' +
      '<span class="chip">' + (info.type === 'workout' ? 'Workout' : info.type === 'walk' ? 'Walk' : 'Rest') + '</span></div>' +
      (info.ex.length ? exList(info.ex) : '') + '</div>';
  }).join('');
  var diff = '<div class="seg">' +
    '<button data-act="diff" data-v="beginner" class="' + (S.diff !== 'intermediate' ? 'on' : '') + '">Beginner</button>' +
    '<button data-act="diff" data-v="intermediate" class="' + (S.diff === 'intermediate' ? 'on' : '') + '">Intermediate</button>' +
  '</div>';
  return '<div class="card"><h2>' + plan().name + '</h2><p class="muted">' + plan().sub + '</p>' +
    '<div class="chips"><span class="chip gold">' + (plan().place === 'home' ? 'Home plan' : 'Gym plan') + '</span>' +
    '<span class="chip">' + (S.diff === 'intermediate' ? 'Intermediate' : 'Beginner') + '</span></div></div>' + diff +
    '<div class="planrows">' + rows + '</div>' +
    '<p class="muted center" style="margin-top:13px">Tap an exercise to see how to do it.</p>';
}

function viewLog() {
  var k = dk(), l = logOf(k), w = S.weights[k];
  var form = '<div class="card"><h2>Today log</h2>' +
    '<label class="field">Weight (kg)</label>' +
    '<input type="number" id="logWeight" inputmode="decimal" step="0.1" value="' + (w || '') + '" placeholder="' + (lastWeight() || 60) + '">' +
    '<label class="field" style="margin-top:12px">Note (optional)</label>' +
    '<textarea id="logNote" placeholder="Felt strong today, squat 40 kg">' + (l && l.note ? esc(l.note) : '') + '</textarea>' +
    '<div class="btns"><button class="btn gold" data-act="save-log">Save log</button>' +
    '<button class="btn ghost" data-act="toggle-done">' + (isDone(k) ? 'Undo done' : 'Mark done') + '</button></div></div>';
  var hist = '';
  for (var i = 0; i < 14; i++) {
    var d = addDays(k, -i), info = dayInfo(d), done = isDone(d), wt = S.weights[d];
    var cls = done ? 'dot done' : (info.type === 'rest' ? 'dot' : 'dot miss');
    hist += '<div class="dayrow"><span class="' + cls + '"></span>' +
      '<span class="dname">' + prettyDay(d) + ' · ' + esc(info.title) + '</span>' +
      '<span class="dmeta">' + (wt ? wt + ' kg' : '') + '</span></div>';
  }
  return '<div class="grid2"><div class="col">' + form + '</div><div class="col">' +
    '<div class="card"><div class="spread"><h3 style="margin:0">Last 14 days</h3>' +
    '<span class="chip">14 days</span></div>' + hist + '</div></div></div>';
}

function stat(v, k) { return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }

function viewProgress() {
  var total = Object.keys(S.logs).filter(function (k) { return S.logs[k].done; }).length;
  var wkeys = Object.keys(S.weights).sort();
  var first = wkeys.length ? S.weights[wkeys[0]] : null;
  var last = wkeys.length ? S.weights[wkeys[wkeys.length - 1]] : null;
  var diff = (first != null && last != null) ? (last - first) : 0;
  var weeks = 0, wk = weekStart(dk());
  for (var i = 0; i < 26; i++) { if (weekComplete(addDays(wk, -7 * i))) weeks++; }

  var rows = '', base = weekStart(dk());
  for (var j = 0; j < 4; j++) {
    var s = addDays(base, -7 * j), ph = weekPhoto(s), wo = weekWorkouts(s), ok = weekComplete(s);
    rows += '<div class="dayrow"><span class="dot ' + (ok ? 'done' : (wo > 0 ? 'miss' : '')) + '"></span>' +
      '<span class="dname">Week of ' + parseKey(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + '</span>' +
      '<span class="dmeta">' + wo + ' workout' + (wo === 1 ? '' : 's') + ' · photo ' + (ph ? 'yes' : 'no') + '</span></div>';
  }

  var photos = Object.keys(S.photos).sort().slice(-9);
  var photoGrid = photos.length
    ? '<div class="photos">' + photos.map(function (p) {
        return '<div class="photo"><img src="' + S.photos[p] + '" alt="' + p + '"><div class="tag">' + p.replace('-W', ' W') + '</div></div>';
      }).join('') + '</div>'
    : '<p class="muted">No photo yet. The week needs one.</p>';

  return '<h2 style="margin:4px 0 12px">Progress</h2>' +
    '<div class="stats">' + stat(streak(), 'Day streak') + stat(total, 'Workouts done') +
    stat(weeks, 'Weeks complete') + stat((diff > 0 ? '+' : '') + (Math.round(diff * 10) / 10), 'Weight change kg') + '</div>' +
    '<div class="grid2">' +
    '<div class="col"><div class="card"><div class="spread"><h3 style="margin:0">Weeks</h3><span class="chip">photo needed</span></div>' + rows +
    '<p class="muted" style="margin-top:8px">A week counts only when it has a photo and at least one workout.</p></div>' +
    '<div class="card"><div class="spread"><h3 style="margin:0">Weight</h3>' +
    '<span class="chip">' + (wkeys.length ? wkeys.length + ' entries' : 'no entries') + '</span></div>' + weightChart(wkeys) + '</div></div>' +
    '<div class="col"><div class="card"><div class="spread"><h3 style="margin:0">Weekly photos</h3>' +
    '<button class="btn sm gold" data-act="add-photo">Add</button></div>' + photoGrid + '</div>' +
    '<div class="card"><h3>Data</h3><p class="muted">Everything is saved on this phone only. No account, no server.</p>' +
    '<div class="btns"><button class="btn ghost" data-act="reset">Delete all data</button></div></div></div></div>';
}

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
    '<div class="xptext"><span>first ' + vals[0] + ' kg</span><span>now ' + vals[vals.length - 1] + ' kg</span></div>';
}

function viewHelp() {
  return '<h2 style="margin:4px 0 12px">Help</h2><div class="grid2"><div class="col">' +
    '<div class="card"><h3>Write your problem</h3>' +
    '<p class="muted">It goes straight to Soumyadeep Mal by email. You can also leave your name and email so he can reply.</p>' +
    '<label class="field" style="margin-top:12px">Your name (optional)</label>' +
    '<input type="text" id="helpName" placeholder="Your name">' +
    '<label class="field" style="margin-top:12px">Your email (optional)</label>' +
    '<input type="text" id="helpEmail" inputmode="email" placeholder="you@example.com">' +
    '<label class="field" style="margin-top:12px">Your problem</label>' +
    '<textarea id="helpMsg" placeholder="Write what is not working or what you need"></textarea>' +
    '<div class="btns"><button class="btn gold" data-act="send-help">Send to Soumyadeep Mal</button></div>' +
    '<div class="btns"><button class="btn ghost" data-act="mail-help">Send by email instead</button></div>' +
    '<p class="muted" id="helpStatus" style="margin-top:10px"></p>' +
    '<p class="muted" style="margin-top:6px;font-size:12px">If sending fails, use the email button. It opens your mail app with the message ready.</p></div></div>' +
    '<div class="col"><div class="card"><h3>Quick answers</h3>' +
    '<p class="muted">Your data stays on this phone. No login, no account.<br>' +
    'The week is complete only after you add one photo.<br>' +
    'Home and Gym can be changed at the top of any screen.<br>' +
    'You can add the app to your home screen from the welcome screen.</p></div></div></div>';
}
