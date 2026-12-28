/* BSP-18: one shared, newest desk snapshot for every dashboard reader.
   The unauthenticated api.github.com limit is 60 requests/hour, so this script never calls it.
   Primary source: the read-only live tunnel (same one the hedge fund page polls), which serves the
   desk feed with no-store and no rate limit. Backups: the raw gist file and the site copy.
   Every desk-feed read on the page is answered from the newest snapshot seen so far, so all tiles
   agree and no tile makes a duplicate request. Older snapshots never replace a newer one,
   including in localStorage. Paper only. */
(function () {
  if (window.__deskFeedSync) return;
  window.__deskFeedSync = true;
  var ID = '4f9dc9ac03d3859eef9281fc57c7abb7';
  var API = 'https://api.github.com/gists/' + ID;
  var RAWHOST = 'https://gist.githubusercontent.com/jschnepple-hash/' + ID + '/raw/';
  var SITE = './assets/live-desk-state.json';
  var LS = 'el_hefe_last_desk_feed_v1';
  var FRESH_MS = 10000;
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

  // Live source: the same read-only Cloudflare tunnel the hedge fund page polls every 2 seconds.
  // It serves the desk feed file directly (no-store), so it is never cached and has no GitHub limit.
  // The tunnel address changes when it restarts, so the address list is: last good address,
  // the published address file on this site, and the address built into the page.
  var LIVE_KEY = 'el_hefe_desk_live_url_v1';
  var LIVE_BUILT_IN = ['https://anthropology-cheapest-elections-outline.trycloudflare.com'];
  var liveUrls = [];
  function addLive(u) {
    u = String(u || '').replace(/\/+$/, '');
    if (/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/.test(u) && liveUrls.indexOf(u) === -1) liveUrls.push(u);
  }
  try { addLive(localStorage.getItem(LIVE_KEY)); } catch (e) {}
  LIVE_BUILT_IN.forEach(addLive);
  var liveOk = false, liveFails = 0, addrAt = 0;
  function loadAddresses() {
    if (Date.now() - addrAt < 5 * 60000) return Promise.resolve();
    addrAt = Date.now();
    return text('./hedge-fund/live-feed.json?bsp=' + Date.now()).then(function (t) {
      try { addLive(JSON.parse(t).url); } catch (e) {}
    }).catch(function () {});
  }
  function fromLive() {
    var i = 0;
    function next() {
      if (i >= liveUrls.length) { liveOk = false; liveFails++; return Promise.resolve(false); }
      var u = liveUrls[i++];
      return text(u + '/desk?bsp=' + Date.now()).then(function (t) {
        if (!consider(t)) throw new Error('bad desk feed');
        liveOk = true; liveFails = 0;
        if (liveUrls[0] !== u) { liveUrls.splice(liveUrls.indexOf(u), 1); liveUrls.unshift(u); }
        try { store.set.call(localStorage, LIVE_KEY, u); } catch (e) {}
        return true;
      }).catch(next);
    }
    return loadAddresses().then(next);
  }
  // Backups, none of which use the 60/hour api.github.com limit: the raw gist file (cached by GitHub
  // for up to about 5 minutes) and the copy committed to this site.
  function fromRaw() { return text(RAWHOST + 'live-desk-state.json?bsp=' + Date.now()).then(consider).catch(function () {}); }
  function fromSite() { return text(SITE + '?bsp=' + Date.now()).then(consider).catch(function () {}); }

  function refresh(force) {
    if (inflight) return inflight;
    if (!force && best && Date.now() - lastRefresh < FRESH_MS) return Promise.resolve(best);
    lastRefresh = Date.now();
    inflight = fromLive().then(function (ok) {
      // Only read the cached backups when the live feed is unavailable, or on the first load.
      if (ok && best && !force) return;
      return Promise.all([fromRaw(), fromSite()]);
    }).then(function () {
      inflight = null; return best;
    }, function () { inflight = null; return best; });
    return inflight;
  }
  window.__deskFeedRefresh = refresh;
  window.__deskFeedLive = function () { return { ok: liveOk, urls: liveUrls.slice() }; };

  function isApi(url) { return url.indexOf(API) === 0 && url.indexOf(API + '/') !== 0; }
  function isRawLatest(url) { return url.indexOf(RAWHOST + 'live-desk-state.json') === 0; }
  function isSite(url) { return /(^|\/)assets\/live-desk-state\.json(\?|$)/.test(url) && url.indexOf('gist') === -1; }

  function answer(api) {
    if (api) {
      return new Response(JSON.stringify({ files: { 'live-desk-state.json': { filename: 'live-desk-state.json', content: bestText, truncated: false } } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(bestText, { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var api = isApi(url), raw = isRawLatest(url), site = isSite(url);
    if (!api && !raw && !site) return native.apply(this, arguments);
    var self = this, args = arguments;
    // Answer every desk-feed read from the one shared snapshot, so no tile makes its own
    // duplicate request. The page's gist API reads are never forwarded to api.github.com.
    return refresh(false).then(function () {
      if (best) return answer(api);
      // Nothing known yet: fall back to the original request (raw/site), or the raw gist for API reads.
      if (!api) return native.apply(self, args);
      return text(RAWHOST + 'live-desk-state.json?bsp=' + Date.now()).then(function (t) {
        consider(t);
        return best ? answer(true) : new Response(t, { status: 200, headers: { 'Content-Type': 'application/json' } });
      });
    });
  };
  refresh(true);
  setInterval(function () { refresh(true); }, 20000);
})();
