/*! RootsON Games SDK v1 — statistici anonime pentru jocuri (fără cookie-uri, fără date personale)
 *
 *  <script src="https://SITE-UL-TAU/sdk/rootson.js"></script>
 *  RootsON.init({ game: 'bounce-up', key: 'bup_...' });   // cheia o găsești în Admin → Settings
 *
 *  RootsON.score(1200, 'classic');        // scor (al doilea parametru = modul de joc, opțional)
 *  RootsON.choice('theme', 'ocean');      // preferință: categorie + alegere
 *  RootsON.event('level_up', 5);          // orice alt eveniment: nume + valoare (opțional)
 */
(function (root) {
  'use strict';
  var API = (document.currentScript && document.currentScript.src ? new URL(document.currentScript.src).origin : location.origin) + '/api/track';
  var cfg = null, queue = [], timer = null, ping = null, sid = null, pid = null;

  function rid() {
    var a = new Uint8Array(12);
    (root.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function (_, i) { a[i] = Math.random() * 256; });
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  function player() {
    try { var v = localStorage.getItem('rootson_pid'); if (!v) { v = rid(); localStorage.setItem('rootson_pid', v); } return v; } catch (e) { return rid(); }
  }
  function send(final) {
    if (!cfg || !queue.length) return;
    var body = JSON.stringify({ game: cfg.game, key: cfg.key, player: pid, session: sid, events: queue.splice(0, 25) });
    try {
      if (final && navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: 'text/plain' }))) return;
      fetch(API, { method: 'POST', body: body, headers: { 'content-type': 'text/plain' }, keepalive: true }).catch(function () {});
    } catch (e) { /* analytics never breaks the game */ }
  }
  function add(n, l, i, v) {
    if (!cfg) return;
    queue.push({ n: n, l: l == null ? undefined : String(l), i: i == null ? undefined : String(i), v: v });
    if (queue.length >= 20) send(); else if (!timer) timer = setTimeout(function () { timer = null; send(); }, 8000);
  }

  root.RootsON = {
    init: function (o) {
      if (cfg || !o || !o.game || !o.key) return;
      cfg = { game: o.game, key: o.key }; pid = player(); sid = rid();
      add('session_start');
      ping = setInterval(function () { if (!document.hidden) { add('ping'); send(); } }, 60000);
      document.addEventListener('visibilitychange', function () { if (document.hidden) { add('ping'); send(true); } });
      root.addEventListener('pagehide', function () { add('session_end'); send(true); });
    },
    score: function (value, mode) { add('score', mode, null, value); },
    choice: function (category, item) { add('choice', category, item); },
    event: function (name, value, label) { add(String(name).toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 24), label, null, value); },
    flush: function () { send(true); }
  };
})(window);
