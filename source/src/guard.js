/* Fluent Quest storage guard. Runs before every other script on the page.
   1. All of the app's keys start with "fq:". The address danshef-hash.github.io is shared by several apps, so the prefix
      keeps this app's data apart from theirs.
   2. A second copy of every "fq:" key in IndexedDB (database "fluent-quest"), kept in step with each write. On boot,
      keys that were wiped, damaged or not saved in localStorage are written back from the copy, and the page reloads once.
   3. A banner that stays when a localStorage write fails (the copy keeps saving).
   4. DataGuard hooks (window.DG_APP), so a restore from the shared backup file can cover only this app. */
(function () {
  "use strict";
  var P = "fq:", T = P + "__t";
  var FQS = window.FQS = { restored: 0, lsFail: 0, idb: null, ready: false };
  var LS = null; try { LS = window.localStorage; } catch (e) { }
  var SS = null; try { SS = window.sessionStorage; } catch (e) { }
  var proto = window.Storage && Storage.prototype;
  FQS.status = function () { return "ההתקדמות נשמרת רק בדפדפן הזה. כדאי לגבות לקובץ מדי פעם."; };
  if (!LS || !proto) return;
  var oSet = proto.setItem, oGet = proto.getItem, oRem = proto.removeItem, oClr = proto.clear;
  function g(k) { try { return oGet.call(LS, k); } catch (e) { return null; } }
  function s(k, v) { try { oSet.call(LS, k, v); return true; } catch (e) { return false; } }
  function mine(k) { return typeof k === "string" && k.indexOf(P) === 0; }
  function keys() { var a = []; try { for (var i = 0; i < LS.length; i++) a.push(LS.key(i)); } catch (e) { } return a; }
  function damaged(v) { if (v == null) return false; try { JSON.parse(v); return false; } catch (e) { return true; } }

  /* ---------- every "fq:" key in memory, kept in step with every write ---------- */
  var MAP = {};
  keys().forEach(function (k) { if (mine(k) && k !== T) MAP[k] = g(k); });
  var BOOT = {}; for (var k0 in MAP) BOOT[k0] = MAP[k0];
  var bootT = +g(T) || 0, lastT = bootT, dirty = false, timer = null, db = null;
  function touch() { lastT = Date.now(); s(T, String(lastT)); }
  proto.setItem = function (k, v) {
    if (this !== LS || !mine(String(k))) return oSet.apply(this, arguments);
    k = String(k); v = String(v);
    if (k === T) { touch(); return; }
    var err = null;
    try { oSet.call(this, k, v); } catch (e) { err = e; }
    MAP[k] = v;
    if (err) { lastT = Date.now(); failed(); } else touch();
    later();
    if (err) throw err;
  };
  proto.removeItem = function (k) {
    if (this !== LS || !mine(String(k))) return oRem.apply(this, arguments);
    k = String(k); oRem.call(this, k);
    if (k !== T) { delete MAP[k]; touch(); later(); }
  };
  proto.clear = function () {
    if (this !== LS) return oClr.apply(this, arguments);
    oClr.call(this); MAP = {}; touch(); later();
  };

  /* ---------- the second copy ---------- */
  var DBN = "fluent-quest", STN = "copy";
  function openDB() {
    return new Promise(function (res) {
      try {
        var r = indexedDB.open(DBN, 1);
        r.onupgradeneeded = function () { r.result.createObjectStore(STN); };
        r.onsuccess = function () { db = r.result; res(db); };
        r.onerror = r.onblocked = function () { res(null); };
      } catch (e) { res(null); }
    });
  }
  function readCopy() {
    return openDB().then(function (d) {
      if (!d) return null;
      return new Promise(function (res) {
        try { var q = d.transaction(STN).objectStore(STN).get("snap"); q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { res(null); }; }
        catch (e) { res(null); }
      });
    });
  }
  function flush() {
    timer = null;
    if (!FQS.ready || !db) return;
    dirty = false;
    var o = { v: 1, t: lastT, keys: {} };
    for (var k in MAP) o.keys[k] = MAP[k];
    try {
      var tx = db.transaction(STN, "readwrite"); tx.objectStore(STN).put(o, "snap");
      tx.oncomplete = function () { FQS.idb = { t: o.t, n: Object.keys(o.keys).length }; };
      tx.onerror = tx.onabort = function () { FQS.idb = null; };
    } catch (e) { FQS.idb = null; }
  }
  function later() { dirty = true; if (FQS.ready && !timer) timer = setTimeout(flush, 300); }
  addEventListener("pagehide", function () { if (dirty) flush(); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden" && dirty) flush(); });

  function start() { if (FQS.ready) return; FQS.ready = true; flush(); }
  var guard = setTimeout(start, 4000);           /* a stuck IndexedDB never holds the app */
  readCopy().then(function (snap) {
    clearTimeout(guard);
    if (FQS.ready) return;
    var ck = snap && snap.keys, ct = snap ? +snap.t || 0 : 0, fix = {}, n = 0;
    if (ck) {
      /* the copy is newer: take what differs. Same age: take only keys that localStorage lost entirely. */
      for (var k in ck) if (!damaged(ck[k]) && ((ct > bootT && BOOT[k] !== ck[k]) || (ct >= bootT && BOOT[k] === undefined))) fix[k] = ck[k];
      for (var j in BOOT) if (damaged(BOOT[j]) && ck[j] != null && !damaged(ck[j])) fix[j] = ck[j];
    }
    for (var f in fix) n++;
    var once = false; try { once = SS && SS.getItem("fq-restored-once") === "1"; } catch (e) { }
    if (n && !once) {
      var all = true;
      for (var w in fix) if (!s(w, fix[w])) { all = false; break; }
      try { SS.setItem("fq-restored-once", "1"); } catch (e) { }
      if (all) {
        s(T, String(Math.max(ct, bootT)));
        try { SS.setItem("fq-restored-n", String(n)); } catch (e) { }
        FQS.ready = true;
        try { proto.setItem = function () { }; proto.removeItem = function () { }; } catch (e) { }
        location.reload();
        return;
      }
    }
    if (n) {
      for (var v in fix) if (MAP[v] === BOOT[v]) MAP[v] = fix[v];
      lastT = Math.max(lastT, ct); failed();
    }
    start();
  }, function () { clearTimeout(guard); start(); });

  /* ---------- messages ---------- */
  function onBody(fn) { if (document.body) fn(); else document.addEventListener("DOMContentLoaded", fn); }
  function note(id, cls, html, keep) {
    onBody(function () {
      var el = document.getElementById(id);
      if (!el) { el = document.createElement("div"); el.id = id; el.className = "fq-note " + cls; el.setAttribute("role", cls === "warn" ? "alert" : "status"); document.body.appendChild(el); }
      el.innerHTML = html + '<button type="button" class="fq-x" data-fqx>הבנתי</button>';
      el.addEventListener("click", function (e) { if (e.target.closest("[data-fqx]")) el.remove(); });
      if (!keep) setTimeout(function () { if (el.parentNode) el.remove(); }, 9000);
    });
  }
  function failed() {
    if (FQS.lsFail) return;
    FQS.lsFail = Date.now();
    note("fqWarn", "warn", "<b>השמירה הרגילה לא הצליחה</b><p>כנראה נגמר המקום שהדפדפן נותן לאתר הזה. ההתקדמות עדיין נשמרת בעותק השני, ותחזור ממנו. כדאי לשמור גיבוי לקובץ במסך ההתקדמות.</p>", true);
  }
  FQS.failed = failed;
  try {
    var rn = SS && SS.getItem("fq-restored-n");
    if (rn) {
      SS.removeItem("fq-restored-n");
      FQS.restored = +rn;
      note("fqOk", "ok", "<b>ההתקדמות שוחזרה מהעותק השני</b><p>חלק מהנתונים לא היו בשמירה הרגילה, והם הוחזרו.</p>", false);
    }
  } catch (e) { }
  FQS.status = function () {
    if (!("indexedDB" in window)) return "ההתקדמות נשמרת בעותק אחד בדפדפן הזה. כדאי לגבות לקובץ מדי פעם.";
    if (FQS.lsFail) return "השמירה הרגילה לא הצליחה. ההתקדמות נשמרת בעותק השני.";
    return "ההתקדמות נשמרת בטלפון הזה בשני עותקים, כך שאם אחד נמחק או נפגם, היא חוזרת מהשני.";
  };
  window.DG_APP = { name: "Fluent Quest", owns: mine };
})();
