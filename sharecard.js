/* Fitness System - share card. Everything is drawn on this phone. */
var CARD_W = 1080, CARD_H = 1920;
var CARD_FONT = 'system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
var SHARE_BLOB = null;

function shareWeeks() { return Object.keys(S.photos).sort(); }

/* ISO week key ("2026-W45") to the Monday of that week */
function weekKeyDate(k) {
  var p = String(k).split('-W'), y = parseInt(p[0], 10), w = parseInt(p[1], 10);
  var jan4 = new Date(y, 0, 4), dow = (jan4.getDay() + 6) % 7;
  return new Date(jan4.getFullYear(), jan4.getMonth(), jan4.getDate() - dow + (w - 1) * 7);
}
function weeksBetween(a, b) {
  var n = Math.round((weekKeyDate(b) - weekKeyDate(a)) / 604800000) + 1;
  return n < 1 ? 1 : n;
}
function shortWeek(k) { return String(k).replace('-W', ' W'); }

function roundPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function cardText(ctx, s, cx, y, size, color, weight, ls) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = ls ? 'left' : 'center';
  ctx.font = (weight || 700) + ' ' + size + 'px ' + CARD_FONT;
  if (!ls) { ctx.fillText(s, cx, y); ctx.restore(); return; }
  var total = 0, i, w;
  for (i = 0; i < s.length; i++) total += ctx.measureText(s[i]).width + (i < s.length - 1 ? ls : 0);
  var x = cx - total / 2;
  for (i = 0; i < s.length; i++) {
    w = ctx.measureText(s[i]).width;
    ctx.fillText(s[i], x, y);
    x += w + ls;
  }
  ctx.restore();
}

function cardPhoto(ctx, img, x, y, w, h, r) {
  ctx.save();
  roundPath(ctx, x, y, w, h, r);
  ctx.clip();
  ctx.fillStyle = '#0b0b0a';
  ctx.fillRect(x, y, w, h);
  if (img && img.width && img.height) {
    var s = Math.max(w / img.width, h / img.height);
    var dw = img.width * s, dh = img.height * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }
  ctx.restore();
  ctx.save();
  roundPath(ctx, x, y, w, h, r);
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(212,175,55,0.9)';
  ctx.stroke();
  ctx.restore();
}

function loadImg(src, cb) {
  var img = new Image();
  var done = false;
  img.onload = function () { if (!done) { done = true; cb(img); } };
  img.onerror = function () { if (!done) { done = true; cb(null); } };
  img.src = src;
}

function cardStats(wk) {
  var out = [{ v: String(weeksBetween(wk[0], wk[wk.length - 1])), k: 'WEEKS' }];
  var wkeys = Object.keys(S.weights).sort();
  if (wkeys.length >= 2) {
    var d = S.weights[wkeys[wkeys.length - 1]] - S.weights[wkeys[0]];
    d = Math.round(d * 10) / 10;
    out.push({ v: (d > 0 ? '+' : '') + d, k: 'KG CHANGE' });
  }
  out.push({ v: String(Object.keys(S.logs).filter(function (k) { return S.logs[k] && S.logs[k].done; }).length), k: 'WORKOUTS' });
  out.push({ v: String(streak()), k: 'STREAK' });
  return out;
}

function paintCard(ctx, first, last) {
  var wk = shareWeeks();
  var glow = ctx.createRadialGradient(540, 120, 40, 540, 120, 900);
  glow.addColorStop(0, 'rgba(212,175,55,0.20)');
  glow.addColorStop(1, 'rgba(212,175,55,0)');
  ctx.fillStyle = '#070707';
  ctx.fillRect(0, 0, CARD_W, CARD_H);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  ctx.save();
  roundPath(ctx, 26, 26, CARD_W - 52, CARD_H - 52, 42);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(212,175,55,0.35)';
  ctx.stroke();
  ctx.restore();

  cardText(ctx, 'FITNESS SYSTEM', 540, 132, 28, '#d4af37', 800, 10);
  ctx.fillStyle = 'rgba(212,175,55,0.8)';
  ctx.fillRect(460, 168, 160, 3);
  cardText(ctx, 'MY PROGRESS', 540, 268, 74, '#fdf6e6', 800, 4);

  var pw = 452, ph = 600, py = 372;
  cardText(ctx, 'BEFORE', 72 + pw / 2, 348, 26, '#f3d98a', 800, 6);
  cardText(ctx, 'NOW', 556 + pw / 2, 348, 26, '#f3d98a', 800, 6);
  cardPhoto(ctx, first, 72, py, pw, ph, 30);
  cardPhoto(ctx, last, 556, py, pw, ph, 30);
  cardText(ctx, shortWeek(wk[0]), 72 + pw / 2, 1020, 26, '#a99a7c', 700, 0);
  cardText(ctx, shortWeek(wk[wk.length - 1]), 556 + pw / 2, 1020, 26, '#a99a7c', 700, 0);

  var st = cardStats(wk), px = 72, py2 = 1066, pw2 = CARD_W - 144, ph2 = 240;
  ctx.save();
  roundPath(ctx, px, py2, pw2, ph2, 30);
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(51,45,34,1)';
  ctx.stroke();
  ctx.restore();
  st.forEach(function (s, i) {
    var cx = px + (pw2 / st.length) * (i + 0.5);
    if (i) {
      ctx.fillStyle = 'rgba(51,45,34,1)';
      ctx.fillRect(px + (pw2 / st.length) * i, py2 + 52, 2, ph2 - 104);
    }
    cardText(ctx, s.v, cx, py2 + 132, 62, '#fdf6e6', 800, 0);
    cardText(ctx, s.k, cx, py2 + 186, 21, '#a99a7c', 700, 4);
  });

  cardText(ctx, 'One week at a time.', 540, 1444, 40, '#c3b593', 500, 0);
  cardText(ctx, 'FITNESS SYSTEM', 540, 1652, 34, '#d4af37', 800, 12);
  cardText(ctx, 'Made by Soumyadeep Mal', 540, 1708, 28, '#a99a7c', 600, 0);
  ctx.fillStyle = 'rgba(212,175,55,0.55)';
  ctx.fillRect(480, 1744, 120, 2);
}

/* Draw the card into a canvas. Calls back with true when the picture is ready. */
function drawShareCard(canvas, cb) {
  var wk = shareWeeks();
  if (wk.length < 2) return cb(false);
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  var ctx = canvas.getContext('2d');
  loadImg(S.photos[wk[0]], function (a) {
    loadImg(S.photos[wk[wk.length - 1]], function (b) {
      if (!a && !b) return cb(false);
      paintCard(ctx, a, b);
      cb(true);
    });
  });
}

function canShareFile(file) {
  try {
    return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [file] }));
  } catch (e) { return false; }
}

function openShareSheet() {
  var wk = shareWeeks();
  if (wk.length < 2) {
    openSheet(sheetHead('Share card', 'Progress') +
      '<div class="card"><p class="muted">Your card needs two week photos: one from before, one from now. Right now you have ' + wk.length + '.</p>' +
      '<p class="muted small" style="margin-top:8px">Take one photo this week. As soon as you have two weeks of photos, the card is ready.</p>' +
      '<div class="btns"><button class="btn gold" data-act="add-photo">Add this week photo</button></div></div>' +
      '<p class="muted small center">Nothing is uploaded. The picture is made on your phone.</p>');
    return;
  }
  SHARE_BLOB = null;
  openSheet(sheetHead('Share card', 'Before and now') +
    '<div class="card"><div id="shareStage"><p class="muted center">Making your card...</p></div>' +
    '<div class="btns"><button class="btn gold" data-act="do-share" id="shareGo" disabled>Please wait</button>' +
    '<button class="btn ghost" data-act="close">Close</button></div>' +
    '<p class="muted small center" style="margin-top:8px">Made on your phone. Nothing is uploaded.</p></div>');
  buildShareCard();
}

function buildShareCard() {
  var stage = document.getElementById('shareStage');
  if (!stage) return;
  var canvas = document.createElement('canvas');
  canvas.className = 'sharepreview';
  drawShareCard(canvas, function (ok) {
    var btn = document.getElementById('shareGo');
    if (!ok) {
      stage.innerHTML = '<p class="muted center">Could not read your photos. Add them again from Progress.</p>';
      if (btn) { btn.disabled = true; btn.textContent = 'Not ready'; }
      return;
    }
    stage.innerHTML = '';
    stage.appendChild(canvas);
    try {
      canvas.toBlob(function (b) {
        SHARE_BLOB = b;
        if (btn && b) {
          btn.disabled = false;
          btn.textContent = canShareFile(new File([b], 'card.jpg', { type: 'image/jpeg' })) ? 'Share' : 'Save';
        }
      }, 'image/jpeg', 0.92);
    } catch (e) {}
  });
}

function doShareCard() {
  if (!SHARE_BLOB) { toast('The card is still loading'); return; }
  var name = 'fitness-system-' + dk() + '.jpg';
  var file = null;
  try { file = new File([SHARE_BLOB], name, { type: 'image/jpeg' }); } catch (e) {}
  if (file && canShareFile(file)) {
    navigator.share({ files: [file], title: 'My progress' }).catch(function () {});
    return;
  }
  var url = URL.createObjectURL(SHARE_BLOB);
  var a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  toast('Saved. Check your Downloads or Photos.');
}
