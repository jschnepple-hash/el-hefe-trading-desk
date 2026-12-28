/* BSP-18: one shared, newest desk snapshot for every dashboard reader.
   GitHub caches api.github.com (about 60s) and the unpinned raw gist (about 5 min) separately, and the
   unauthenticated API allows 60 requests/hour. So: ask the gist commits list (newest first) for the latest
   revision id, then read that revision's raw file, which never changes and is never stale. Every gist read
   on the page is answered with the newest snapshot seen so far, so all tiles agree. Older snapshots can
   never replace a newer one, including in localStorage. Paper only. */
(function () {
  if (window.__deskFeedSync) return;
  window.__deskFeedSync = true;
  var ID = '4f9dc9ac03d3859eef9281fc57c7abb7';
  var API = 'https://api.github.com/gists/' + ID;
  var RAWHOST = 'https://gist.githubusercontent.com/jschnepple-hash/' + ID + '/raw/';
  var SITE = './assets/live-desk-state.json';
  var LS = 'el_hefe_last_desk_feed_v1';
  var FRESH_MS = 20000;
  var native = window.fetch;
  var store = { set: window.Storage ? Storage.prototype.setItem : null };
  if (!native) return;
  var best = null, bestText = null, bestT = -1, bestBad = true;
  var lastRefresh = 0, inflight = null, commitsBlockedUntil = 0;

  function stamp(d) { var t = Date.parse((d && d.updated_at_iso) || ''); return isFinite(t) ? t : -1; }
  function valid(d) { return !!d && typeof d === 'object' && !!d.pods && Array.isArray(d.bots); }
  // A snapshot is corrupt when an open position has no entry price but its P&L equals the whole
  // position value (for example LINK entry 0 with P&L +$6,331). That produced the false large profit.
  function corrupt(d) {
    var bad = false;
    function check(p) {
      if (!p || typeof p !== 'object') return;
      var e = p.entry != null ? p.entry : p.entry_price;
      if (e == null || Number(e) > 0) return;
      var pnl = Number(p.pnl != null ? p.pnl : (p.unreal != null ? p.unreal : p.unrealized_pnl));
      var q = Number(p.qty != null ? p.qty : p.size), m = Number(p.mark != null ? p.mark : p.mark_price);
      if (isFinite(pnl) && q > 0 && m > 0 && Math.abs(Math.abs(pnl) - q * m) <= 0.02 * q * m) bad = true;
    }
    (d.bots || []).forEach(function (b) { (b.positions || []).forEach(check); (b.open_positions || []).forEach(check); });
    var bp = d.bullpen || {};
    ['spot_desk', 'futures_desk', 'market_intel_desk', 'market_intel'].forEach(function (k) {
      var x = bp[k]; if (x && typeof x === 'object') (x.positions || x.open_positions || x.active_trades || []).forEach(check);
    });
    return bad;
  }
  function consider(text) {
    var d;
    try { d = JSON.parse(text); } catch (e) { return false; }
    if (!valid(d)) return false;
    var t = stamp(d), bad = corrupt(d);
    var take = false;
    if (!best) take = true;
    else if (bestBad && !bad) take = t >= bestT - 15 * 60000; // a good snapshot beats a recent corrupt one
    else if (!bestBad && bad) take = false;
    else take = t > bestT;
    if (take) {
      best = d; bestText = text; bestT = t; bestBad = bad;
      window.__deskFeedBest = d;
      try {
        var cur = JSON.parse(localStorage.getItem(LS) || 'null');
        if (!cur || stamp(cur) < t || (corrupt(cur) && !bad)) store.set.call(localStorage, LS, text);
      } catch (e) {}
    }
    return true;
  }
  try { var s = localStorage.getItem(LS); if (s) consider(s); } catch (e) {}

  // Block older snapshots from overwriting a newer stored one.
  try {
    var proto = window.Storage && Storage.prototype;
    if (proto && !proto.__deskFeedGuard) {
      var origSet = proto.setItem;
      proto.setItem = function (k, v) {
        if (k === LS && this === window.localStorage) {
          try {
            var nv = JSON.parse(v), cur = JSON.parse(origGet.call(this, LS) || 'null');
            if (cur && valid(cur) && valid(nv)) {
              if (stamp(nv) < stamp(cur) && !(corrupt(cur) && !corrupt(nv))) return;
              if (corrupt(nv) && !corrupt(cur)) return;
            }
            if (valid(nv)) consider(v);
          } catch (e) {}
        }
        return origSet.apply(this, arguments);
      };
      var origGet = proto.getItem;
      proto.__deskFeedGuard = true;
    }
  } catch (e) {}

  function get(url, ms) {
    var ctl = window.AbortController ? new AbortController() : null;
    var to = ctl ? setTimeout(function () { ctl.abort(); }, ms || 9000) : null;
    return native.call(window, url, { cache: 'no-store', signal: ctl ? ctl.signal : undefined }).then(function (r) {
      if (to) clearTimeout(to);
      return r;
    }, function (e) { if (to) clearTimeout(to); throw e; });
  }
  function text(url) { return get(url).then(function (r) { if (!r.ok) { var e = new Error('http ' + r.status); e.status = r.status; throw e; } return r.text(); }); }

  function fromCommits() {
    if (Date.now() < commitsBlockedUntil) return Promise.resolve();
    return get(API + '/commits?per_page=1&bsp=' + Date.now() + Math.random().toString(36).slice(2)).then(function (r) {
      if (r.status === 403 || r.status === 429) { commitsBlockedUntil = Date.now() + 10 * 60000; throw new Error('rate'); }
      if (!r.ok) throw new Error('commits ' + r.status);
      return r.json();
    }).then(function (arr) {
      var v = arr && arr[0] && arr[0].version;
      if (!v) return;
      return text(RAWHOST + v + '/live-desk-state.json').then(consider);
    }).catch(function () {});
  }
  function fromApi() {
    return get(API + '?bsp=' + Date.now()).then(function (r) {
      if (!r.ok) return;
      return r.json().then(function (g) {
        var f = g && g.files && g.files['live-desk-state.json'];
        if (!f) return;
        if (f.content && !f.truncated) { consider(f.content); return; }
        if (f.raw_url) return text(f.raw_url).then(consider);
      });
    }).catch(function () {});
  }
  function fromRaw() { return text(RAWHOST + 'live-desk-state.json?bsp=' + Date.now()).then(consider).catch(function () {}); }
  function fromSite() { return text(SITE + '?bsp=' + Date.now()).then(consider).catch(function () {}); }

  function refresh(force) {
    if (inflight) return inflight;
    if (!force && best && Date.now() - lastRefresh < FRESH_MS) return Promise.resolve(best);
    lastRefresh = Date.now();
    inflight = Promise.all([fromCommits(), fromApi(), fromRaw(), fromSite()]).then(function () {
      inflight = null; return best;
    }, function () { inflight = null; return best; });
    return inflight;
  }
  window.__deskFeedRefresh = refresh;

  function isApi(url) { return url.indexOf(API) === 0 && url.indexOf(API + '/') !== 0; }
  function isRawLatest(url) { return url.indexOf(RAWHOST + 'live-desk-state.json') === 0; }
  function isSite(url) { return /(^|\/)assets\/live-desk-state\.json(\?|$)/.test(url) && url.indexOf('gist') === -1; }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var api = isApi(url), raw = isRawLatest(url), site = isSite(url);
    if (!api && !raw && !site) return native.apply(this, arguments);
    var self = this, args = arguments;
    // Record whatever the direct request returns, then answer with the newest snapshot known.
    var direct = native.apply(self, args).then(function (r) {
      if (r && r.ok) {
        r.clone().text().then(function (t) {
          if (api) {
            try {
              var g = JSON.parse(t), f = g.files && g.files['live-desk-state.json'];
              if (f && f.content && !f.truncated) consider(f.content);
            } catch (e) {}
          } else consider(t);
        }).catch(function () {});
      }
      return r;
    }, function (e) { return { failed: e }; });
    return Promise.all([direct, refresh(false)]).then(function (res) {
      var r = res[0];
      if (!best) {
        if (r && r.failed) throw r.failed;
        return r;
      }
      if (api) {
        return new Response(JSON.stringify({ files: { 'live-desk-state.json': { filename: 'live-desk-state.json', content: bestText, truncated: false } } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response(bestText, { status: 200, headers: { 'Content-Type': 'application/json' } });
    });
  };
  refresh(true);
  setInterval(function () { refresh(true); }, 30000);
})();
