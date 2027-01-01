/* Bullpen · Live Account Balance graph (staging) — injected after Box #4 KPI grid, above Box #5. Does not touch Box #5. */
(function () {
  "use strict";
  if (window.__lbGraphLoaded) return;
  window.__lbGraphLoaded = true;

  // Real Coinbase "Primary" (Main account) holdings, read from the connected Coinbase account on 2026-12-21 09:52 AM PT.
  // Kraken live balance is not readable (no Kraken API credentials configured). Robinhood is not connected.
  var ACCOUNT = {
    label: "Main account",
    venue: "Coinbase",
    snapshotPt: "Dec 21, 2026 9:52 AM PT",
    cashUsd: 0,
    holdings: [{ sym: "XRP", qty: 0.0047901473, product: "XRP-USD" }],
    otherUsd: 0.0000008 // USDT dust
  };

  var TFS = [
    { k: "24H", label: "24H", secs: 86400, gran: 300 },
    { k: "1W", label: "1W", secs: 7 * 86400, gran: 3600 },
    { k: "1M", label: "1M", secs: 30 * 86400, gran: 21600 },
    { k: "3M", label: "3M", secs: 91 * 86400, gran: 86400 },
    { k: "6M", label: "6M", secs: 182 * 86400, gran: 86400 },
    { k: "All", label: "All", secs: 730 * 86400, gran: 86400 }
  ];

  var state = { tf: "24H", series: {}, loading: {}, hidden: false, scrub: null, livePrice: {}, errors: {} };

  var css = [
    "#lb-graph{position:relative;margin:12px 0 0;padding:36px 14px 14px;border:1px solid rgba(0,255,102,0.45);border-radius:14px;background:#07120a;color:#00ff66;font-family:'JetBrains Mono',ui-monospace,Menlo,monospace;box-sizing:border-box;width:100%;overflow:hidden;}",
    "#lb-graph *{box-sizing:border-box;}",
    "#lb-graph .lb-pill{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;border:1px solid rgba(0,255,102,0.55);background:rgba(0,255,102,0.08);color:#9dffbf;font-size:13px;font-weight:700;letter-spacing:.3px;}",
    "#lb-graph .lb-balrow{display:flex;align-items:center;gap:12px;margin-top:12px;}",
    "#lb-graph .lb-bal{font-size:40px;line-height:1.05;font-weight:800;color:#eafff1;letter-spacing:-.5px;font-variant-numeric:tabular-nums;white-space:nowrap;}",
    "#lb-graph .lb-eye{background:none;border:0;padding:4px;cursor:pointer;color:#7dff8f;display:inline-flex;}",
    "#lb-graph .lb-delta{margin-top:6px;font-size:14px;font-weight:700;min-height:20px;font-variant-numeric:tabular-nums;}",
    "#lb-graph .lb-delta .lb-tf{color:#7dff8f;margin-left:6px;font-weight:700;}",
    "#lb-graph .lb-delta .lb-when{color:#9dffbf;margin-left:8px;font-weight:500;font-size:12px;}",
    "#lb-graph .lb-up{color:#00ff66;} #lb-graph .lb-down{color:#ff3b5c;}",
    "#lb-graph .lb-kept{margin-top:8px;font-size:14px;font-weight:700;color:#9dffbf;font-variant-numeric:tabular-nums;}",
    "#lb-graph .lb-kept b{color:#eafff1;font-size:18px;margin-left:6px;}",
    "#lb-graph .lb-sub{margin-top:4px;font-size:11px;color:#6fbf86;letter-spacing:.2px;}",
    "#lb-graph .lb-chart{position:relative;margin-top:10px;height:230px;touch-action:pan-y;cursor:crosshair;user-select:none;-webkit-user-select:none;}",
    "#lb-graph svg{display:block;width:100%;height:100%;overflow:visible;}",
    "#lb-graph .lb-hi,#lb-graph .lb-lo{position:absolute;font-size:12px;font-weight:700;color:#b9ffd0;pointer-events:none;white-space:nowrap;text-shadow:0 0 6px rgba(0,0,0,.9);}",
    "#lb-graph .lb-hi{left:2px;} #lb-graph .lb-lo{right:2px;}",
    "#lb-graph .lb-msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#7dff8f;font-size:13px;}",
    "#lb-graph .lb-tfs{display:flex;gap:6px;margin-top:12px;}",
    "#lb-graph .lb-tfs button{flex:1 1 0;min-width:0;padding:8px 0;border-radius:999px;border:1px solid rgba(0,255,102,0.28);background:transparent;color:#7dff8f;font:700 13px/1 'JetBrains Mono',ui-monospace,monospace;cursor:pointer;}",
    "#lb-graph .lb-tfs button.on{border-color:#00ff66;background:rgba(0,255,102,0.16);color:#eafff1;box-shadow:0 0 10px rgba(0,255,102,0.55), inset 0 0 8px rgba(0,255,102,0.25);}",
    "#lb-radar-row{display:flex !important;flex-direction:row;flex-wrap:nowrap;justify-content:center;align-items:center;gap:12px;margin-bottom:10px;width:100%;box-sizing:border-box;}",
    "#lb-radar-row > .td-cmdstation{flex:0 1 auto;min-width:0;margin:0 !important;text-align:center !important;max-width:calc(100% - var(--lb-radar-size,240px) - 12px) !important;}",
    "#lb-radar-row .td-cmdstation > canvas{display:block !important;margin-left:auto !important;margin-right:auto !important;width:100% !important;max-width:640px !important;height:auto !important;}",
    "@media (min-width:1100px){#lb-radar-row .td-cmdstation > canvas{width:712px !important;max-width:712px !important;}}",
    "#lb-radar-row .td-cmdstation-h{text-align:center !important;}",
    "#lb-radar-slot{flex:0 0 auto;flex-shrink:0 !important;align-self:center;overflow:visible;min-width:var(--lb-radar-size,240px) !important;width:var(--lb-radar-size,240px) !important;height:var(--lb-radar-size,240px) !important;box-sizing:border-box;position:relative;}",
    "#lb-radar-slot > .td-panel{margin-top:0 !important;padding:20px 16px 12px !important;box-sizing:border-box;width:100% !important;height:100% !important;display:flex !important;flex-direction:column;overflow:visible !important;}",
    "#lb-radar-slot .td-panel > div:first-child{display:none !important;}",
    "#lb-radar-slot .td-radar-stage{grid-template-columns:minmax(0,1fr) !important;display:block !important;min-height:0 !important;flex:1 1 auto;width:100%;height:100%;}",
    "#lb-radar-slot .td-radar-stage > :not(.td-radar-scope){display:none !important;}",
    "#lb-radar-slot .td-radar-scope{width:100% !important;height:100% !important;min-height:0 !important;max-width:none !important;aspect-ratio:auto;box-sizing:border-box;position:relative;}",
    "#lb-radar-slot .td-radar-scope canvas{width:100% !important;height:100% !important;min-height:0 !important;}",
    "#lb-radar-slot .td-radar-blip{transform:translate(-50%,-50%) !important;transform-origin:center;font-size:12px !important;font-weight:800 !important;letter-spacing:0.2px !important;padding:3px 5px !important;line-height:1.15 !important;white-space:nowrap;}",
    "#lb-radar-slot .lb-radar-title{position:absolute;top:7px;left:0;right:0;text-align:center;font:800 14px/1 'JetBrains Mono',ui-monospace,monospace;letter-spacing:1.5px;color:#7dff8f;text-shadow:0 0 6px rgba(0,255,102,0.6);pointer-events:none;z-index:3;}",
    "@media (max-width:639px){#lb-radar-row{flex-direction:column;align-items:center;gap:8px;} #lb-radar-row > .td-cmdstation{max-width:100% !important;} #lb-radar-slot .td-radar-blip{font-size:12px !important;padding:2px 6px !important;}}",
    "#lb-graph .lb-live{margin-top:8px;border:1px solid rgba(0,255,102,0.28);border-radius:10px;background:#040b06;padding:6px 8px 4px;}",
    "#lb-graph .lb-live-h{display:flex;align-items:center;gap:6px;font-size:10px;font-weight:800;letter-spacing:1px;color:#7dff8f;}",
    "#lb-graph .lb-live-v{margin-left:auto;color:#eafff1;font-size:12px;letter-spacing:0;font-variant-numeric:tabular-nums;}",
    "#lb-graph .lb-live svg{display:block;width:100%;height:64px;margin-top:4px;}",
    "#lb-graph .lb-clock{margin-top:8px;padding:6px 8px;border-radius:8px;background:rgba(0,255,102,0.06);border:1px solid rgba(0,255,102,0.22);font-size:12px;font-weight:700;color:#b9ffd0;text-align:center;font-variant-numeric:tabular-nums;letter-spacing:0.3px;}",
    "#lb-graph .lb-live-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#00ff66;margin-right:7px;box-shadow:0 0 6px #00ff66;animation:lb-pulse 1.2s ease-in-out infinite;vertical-align:middle;}",
    "@keyframes lb-pulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:0.35;transform:scale(0.8);}}",
    "#lb-b5-openval{box-sizing:border-box;align-self:flex-end;margin-top:0;margin-bottom:8px;max-width:100%;border:1px solid rgba(0,255,65,0.55);border-radius:8px;padding:6px 8px;background:rgb(7,17,9);display:block !important;justify-content:flex-start !important;}",
    "#lb-b5-openval .hv-tile-v{white-space:nowrap;}",
    "#lb-b5-openval.lb-narrow .hv-tile-v{font-size:15px !important;}",
    "#lb-b5-openval.lb-narrow .hv-tile-s{font-size:9px;}",
    "#lb-b5-openval > .hv-tile-k,#lb-b5-openval > .hv-tile-v,#lb-b5-openval > .hv-tile-s{display:block !important;gap:normal !important;padding:0 !important;border:0 !important;margin-left:0 !important;margin-right:0 !important;background:none !important;}",
    "#lb-b5-openval .hv-tile-k,#lb-b5-openval .hv-tile-s{white-space:nowrap;}",
    "#lb-b5-openval.lb-narrow .hv-tile-k{font-size:8px !important;letter-spacing:0.3px;}",
    "#lb-b5-openval.lb-narrow .hv-tile-s{font-size:8px !important;letter-spacing:0;}",
    "#lb-open-row{box-sizing:border-box;min-width:0;display:flex;}",
    ".td-charts-row.lb-open-grid{grid-template-columns:repeat(2, minmax(0, 1fr)) !important;}",
    "@media (max-width:767px){.td-charts-row.lb-open-grid{grid-template-columns:minmax(0, 1fr) !important;}}",
    "#lb-open{box-sizing:border-box;flex:1 1 auto;width:100%;min-height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:10px 12px;border:1px solid rgba(0, 255, 65, 0.55);border-radius:12px;background:rgb(7, 17, 9);color:#00ff66;font-family:'JetBrains Mono',ui-monospace,Menlo,monospace;}",
    "#lb-open .k{font-size:15px;font-weight:800;letter-spacing:1.4px;color:#00ff41;text-transform:uppercase;}",
    "#lb-open .v{font-size:52px;font-weight:800;color:#eafff1;margin-top:14px;font-variant-numeric:tabular-nums;line-height:1.05;text-shadow:0 0 14px rgba(0,255,102,0.35);}",
    "#lb-open .s{font-size:13px;color:#7dff8f;margin-top:10px;line-height:1.5;}",
    "#lb-open .s b{color:#b9ffd0;}",
    "@media (max-width:420px){#lb-open .v{font-size:44px;} #lb-open{min-height:300px;}}",
    "@media (max-width:420px){#lb-graph .lb-bal{font-size:34px;} #lb-graph .lb-chart{height:200px;} #lb-graph .lb-tfs button{font-size:12px;padding:8px 0;}}"
  ].join("\n");

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function svgEl(tag, attrs) { var e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  function fmtUsd(v) {
    if (v == null || !isFinite(v)) return "—";
    var a = Math.abs(v);
    var d = a >= 1 ? 2 : a >= 0.01 ? 4 : 6;
    return (v < 0 ? "-$" : "$") + a.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function fmtSigned(v) {
    if (v == null || !isFinite(v)) return "—";
    var a = Math.abs(v);
    var d = a >= 1 ? 2 : a >= 0.0001 ? 6 : 8;
    return (v < 0 ? "-$" : "+$") + a.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function fmtTime(t, tf) {
    var d = new Date(t * 1000);
    var o = { timeZone: "America/Los_Angeles" };
    if (tf === "24H") return d.toLocaleString("en-US", Object.assign({ hour: "numeric", minute: "2-digit" }, o)) + " PT";
    if (tf === "1W" || tf === "1M") return d.toLocaleString("en-US", Object.assign({ month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }, o)) + " PT";
    return d.toLocaleString("en-US", Object.assign({ month: "short", day: "numeric", year: "numeric" }, o));
  }

  function valueAt(prices) {
    var v = ACCOUNT.cashUsd + ACCOUNT.otherUsd;
    for (var i = 0; i < ACCOUNT.holdings.length; i++) v += ACCOUNT.holdings[i].qty * prices[i];
    return v;
  }

  async function fetchCandles(product, gran, startS, endS) {
    var out = [];
    var step = gran * 300;
    for (var s = startS; s < endS; s += step) {
      var e = Math.min(endS, s + step);
      var url = "https://api.exchange.coinbase.com/products/" + product + "/candles?granularity=" + gran +
        "&start=" + new Date(s * 1000).toISOString() + "&end=" + new Date(e * 1000).toISOString();
      var r = await fetch(url, { cache: "no-store" });
      if (!r.ok) throw new Error("candles " + r.status);
      var arr = await r.json();
      for (var i = 0; i < arr.length; i++) out.push(arr[i]);
    }
    var map = {};
    out.forEach(function (c) { map[c[0]] = c; });
    return Object.keys(map).map(Number).sort(function (a, b) { return a - b; }).map(function (t) { return map[t]; });
  }

  async function liveSpot(product) {
    var r = await fetch("https://api.coinbase.com/v2/prices/" + product + "/spot", { cache: "no-store" });
    if (!r.ok) throw new Error("spot " + r.status);
    var j = await r.json();
    return Number(j.data.amount);
  }

  // ---- Paper Desk · Combined Equity (Jason, Dec 21): real recorded combined_paper_equity snapshots ----
  var PAPER_HIST = "./assets/paper-desk-unrealized-pnl-history.json";
  var GIST_ID = "4f9dc9ac03d3859eef9281fc57c7abb7";
  var paper = { pts: {}, bundled: false, startT: null, liveT: null, err: null, busy: false };
  function paperAdd(t, v) {
    t = Math.floor(Number(t)); v = Number(v);
    if (isFinite(t) && isFinite(v)) paper.pts[t] = v;
  }
  function paperSorted() {
    return Object.keys(paper.pts).map(Number).sort(function (a, b) { return a - b; }).map(function (t) { return { t: t, v: paper.pts[t] }; });
  }
  async function timedFetch(url, ms) {
    var ctl = window.AbortController ? new AbortController() : null;
    var to = ctl ? setTimeout(function () { ctl.abort(); }, ms) : null;
    try { return await fetch(url, { cache: "no-store", signal: ctl ? ctl.signal : undefined }); }
    finally { if (to) clearTimeout(to); }
  }
  function deskPositions(d) {
    var out = [];
    (d && d.bots || []).forEach(function (bt) {
      var primary = Array.isArray(bt.positions) ? bt.positions : [];
      var secondary = Array.isArray(bt.open_positions) ? bt.open_positions : [];
      var list = primary.length ? primary : secondary;
      list.forEach(function (ps) { if (ps && typeof ps === "object") out.push(ps); });
    });
    // Separate desks published in the same feed (spot desk; futures / Market Intel desks if the feed lists them).
    // Added once each; skipped if the same pair + entry is already held by a 26-bot desk bot.
    var seen = {};
    out.forEach(function (ps) { seen[deskPosKey(ps)] = 1; });
    var bp = (d && d.bullpen) || {};
    [bp.spot_desk, bp.futures_desk, bp.market_intel_desk, bp.market_intel].forEach(function (desk) {
      if (!desk || typeof desk !== "object") return;
      var list = Array.isArray(desk.positions) ? desk.positions : (Array.isArray(desk.open_positions) ? desk.open_positions : (Array.isArray(desk.active_trades) ? desk.active_trades : []));
      list.forEach(function (p) {
        if (!p || typeof p !== "object") return;
        var n = {
          pair: p.pair || p.symbol || p.product_id || p.contract,
          side: p.side || "LONG",
          qty: p.qty != null ? p.qty : p.size,
          entry: p.entry != null ? p.entry : p.entry_price,
          mark: p.mark != null ? p.mark : (p.mark_price != null ? p.mark_price : p.mark_bid),
          pnl: p.pnl != null ? p.pnl : (p.unreal != null ? p.unreal : (p.unrealized_pnl != null ? p.unrealized_pnl : p.unrealized_gross_usd)),
          size_usd: p.size_usd || p.notional_usd || p.notional,
          separateDesk: true
        };
        var k = deskPosKey(n);
        if (seen[k]) return;
        seen[k] = 1;
        out.push(n);
      });
    });
    return out;
  }
  // Corrupted snapshot: an open position with entry 0 whose P&L equals the whole position value.
  function bspCorruptSnapshot(d) {
    var bad = false;
    function check(p) {
      if (!p || typeof p !== "object") return;
      var e = p.entry != null ? p.entry : p.entry_price;
      if (e == null || Number(e) > 0) return;
      var pnl = Number(p.pnl != null ? p.pnl : (p.unreal != null ? p.unreal : p.unrealized_pnl));
      var q = Number(p.qty != null ? p.qty : p.size), m = Number(p.mark != null ? p.mark : p.mark_price);
      if (isFinite(pnl) && q > 0 && m > 0 && Math.abs(Math.abs(pnl) - q * m) <= 0.02 * q * m) bad = true;
    }
    (d && d.bots || []).forEach(function (b) { (b.positions || []).forEach(check); (b.open_positions || []).forEach(check); });
    var bp = (d && d.bullpen) || {};
    ["spot_desk", "futures_desk", "market_intel_desk", "market_intel"].forEach(function (k) {
      var x = bp[k]; if (x && typeof x === "object") (x.positions || x.open_positions || x.active_trades || []).forEach(check);
    });
    return bad;
  }
  // Recorded unrealized P&L on this desk has stayed within a few hundred dollars; a jump past $2,500
  // came from the corrupted entry-0 snapshots (LINK +$6,331).
  function bspCorruptValue(v) { v = Number(v); return isFinite(v) && Math.abs(v) >= 2500; }
  try {
    var bspHc = JSON.parse(localStorage.getItem("lb-paper-upnl-hist-extra-alldesks") || "[]");
    if (Array.isArray(bspHc)) {
      var bspKeep = bspHc.filter(function (p) { return !(p && bspCorruptValue(p[1])); });
      if (bspKeep.length !== bspHc.length) localStorage.setItem("lb-paper-upnl-hist-extra-alldesks", JSON.stringify(bspKeep));
    }
  } catch (e) {}
  function deskPosKey(ps) {
    var pair = String(ps.pair || ps.symbol || "").toUpperCase().replace(/-/g, "/");
    var entry = Number(ps.entry != null ? ps.entry : ps.entry_price);
    return pair + "|" + (isFinite(entry) ? String(Math.round(entry * 1e8) / 1e8) : "");
  }
  function posNotional(ps) {
    var n = Number(ps.size_usd || ps.notional_usd || ps.notional || 0);
    if (n > 0) return n;
    var q = Number(ps.qty || 0);
    var en = Number(ps.entry || ps.entry_price || 0);
    var mk = Number(ps.mark || ps.mark_price || 0);
    if (q > 0 && (en || mk)) return q * (en || mk);
    return 0;
  }
  // Recorded position pnl, moved only by the live price change since the recorded mark. Shorts invert the move.
  function posPnl(ps, livePx) {
    var recorded = Number(ps.pnl);
    var n = posNotional(ps);
    var en = Number(ps.entry || ps.entry_price || 0);
    var mk = Number(ps.mark || ps.mark_price || 0);
    var px = livePx > 0 ? livePx : mk;
    var short = /short/i.test(String(ps.side || ""));
    if (isFinite(recorded) && n > 0 && en > 0 && mk > 0 && px > 0) {
      var adj = short ? (mk - px) / en * n : (px - mk) / en * n;
      return recorded + adj;
    }
    if (isFinite(recorded)) return recorded;
    if (n > 0 && en > 0 && px > 0) return short ? n * (en - px) / en : n * (px - en) / en;
    return null;
  }
  function unrealizedPnl(d, px) {
    var list = deskPositions(d);
    var total = 0, count = 0;
    for (var i = 0; i < list.length; i++) {
      var ps = list[i];
      var sym = String(ps.pair || ps.symbol || "").split(/[\\/-]/)[0].toUpperCase();
      var live = px ? (px[sym] || 0) : 0;
      var pnl = posPnl(ps, live);
      if (pnl == null || !isFinite(pnl)) continue;
      total += pnl; count++;
    }
    return { total: total, count: count, positions: list.length };
  }
  function signedUsd(v, digits) {
    var d = digits == null ? 2 : digits;
    return (v < 0 ? "-$" : v > 0 ? "+$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  async function paperLoadBundled() {
    if (paper.bundled) return;
    try {
      var r = await timedFetch(PAPER_HIST + "?v=20261221-1045", 10000);
      if (r.ok) {
        var j = await r.json();
        (j.points || []).forEach(function (p) { paperAdd(p[0], p[1]); });
        (j.points || []).forEach(function (p) { var bt = Math.floor(Number(p[0])); if (isFinite(bt) && bt > (paper.bundledEnd || 0)) paper.bundledEnd = bt; });
      }
    } catch (e) {}
    paper.bundled = true;
  }
  // Pull any recorded snapshots published after the bundled history (gist revision history), cached locally.
  async function paperLoadRevisions() {
    try {
      var cached = JSON.parse(localStorage.getItem("lb-paper-upnl-hist-extra-alldesks") || "[]");
      // Drop corrupted history (false large profit from a snapshot with entry 0) so it is never drawn.
      cached = cached.filter(function (p) { return !bspCorruptValue(p[1]); });
      cached.forEach(function (p) { paperAdd(p[0], p[1]); });
    } catch (e) {}
    var all = paperSorted();
    // Start from the end of the bundled recorded history. Using the newest point skipped every revision,
    // because the live snapshot (added just before) is always the newest point.
    var lastT = paper.bundledEnd || (all.length ? all[0].t : 0);
    var revs = [];
    for (var page = 1; page <= 6; page++) {
      var r = await timedFetch("https://api.github.com/gists/" + GIST_ID + "/commits?per_page=100&page=" + page, 10000);
      if (!r.ok) break;
      var arr = await r.json();
      if (!arr.length) break;
      var stop = false;
      for (var i = 0; i < arr.length; i++) {
        var ct = Math.floor(new Date(arr[i].committed_at).getTime() / 1000);
        if (ct <= lastT - 120) { stop = true; break; }
        revs.push(arr[i].version);
      }
      if (stop || arr.length < 100) break;
    }
    for (var k = 0; k < revs.length; k += 6) {
      await Promise.all(revs.slice(k, k + 6).map(async function (v) {
        try {
          var rr = await timedFetch("https://gist.githubusercontent.com/jschnepple-hash/" + GIST_ID + "/raw/" + v + "/live-desk-state.json", 10000);
          if (!rr.ok) return;
          var d = await rr.json();
          if (d.updated_at_iso && !bspCorruptSnapshot(d)) {
            var ov = unrealizedPnl(d, null);
            if (ov.positions > 0) paperAdd(new Date(d.updated_at_iso).getTime() / 1000, Math.round(ov.total * 100) / 100);
          }
        } catch (e) {}
      }));
    }
    try {
      var extra = paperSorted().filter(function (p) { return true; }).map(function (p) { return [p.t, p.v]; });
      localStorage.setItem("lb-paper-upnl-hist-extra-alldesks", JSON.stringify(extra.slice(-3000)));
    } catch (e) {}
  }
  async function paperLoadLive() {
    var r = await timedFetch("https://gist.githubusercontent.com/jschnepple-hash/" + GIST_ID + "/raw/live-desk-state.json?t=" + Date.now(), 10000);
    if (!r.ok) throw new Error("desk feed " + r.status);
    var d = await r.json();
    var syms = {};
    deskPositions(d).forEach(function (ps) {
      var sy = String(ps.pair || ps.symbol || "").split(/[\/-]/)[0].toUpperCase();
      if (sy) syms[sy] = 1;
    });
    await Promise.all(Object.keys(syms).map(async function (sy) {
      try { var rr = await timedFetch("https://api.coinbase.com/v2/prices/" + sy + "-USD/spot", 8000); if (rr.ok) { var j = await rr.json(); var v = Number(j.data.amount); if (v > 0) opState.px[sy] = v; } } catch (e) {}
    }));
    var ovl = unrealizedPnl(d, opState.px);
    if (!(ovl.positions > 0) && !(d.bots && d.bots.length)) throw new Error("no open positions detail");
    if (bspCorruptSnapshot(d) && paper.desk && !bspCorruptSnapshot(paper.desk)) return;
    paper.desk = d;
    renderKept();
    var eq = Math.round(ovl.total * 100) / 100;
    paper.count = ovl.count;
    var t = d.updated_at_iso ? Math.floor(new Date(d.updated_at_iso).getTime() / 1000) : Math.floor(Date.now() / 1000);
    if (!isFinite(t)) t = Math.floor(Date.now() / 1000);
    if (!bspCorruptSnapshot(d) && !bspCorruptValue(eq)) paperAdd(t, eq);
    paper.liveT = t;
    paper.liveV = Number(eq);
    paper.feedPt = d.updated_at_pt || "";
  }
  function paperBuildSeries() {
    Object.keys(paper.pts).forEach(function (k) { if (bspCorruptValue(paper.pts[k])) delete paper.pts[k]; });
    var all = paperSorted();
    if (all.length < 2) return;
    paper.startT = all[0].t;
    var now = Math.floor(Date.now() / 1000);
    if (paper.ticks.length) {
      var lastRec = all.length ? all[all.length - 1].t : 0;
      paper.ticks.forEach(function (tk) { if (tk.t > lastRec) all.push({ t: tk.t, v: tk.v }); });
    }
    TFS.forEach(function (tf) {
      var from = now - tf.secs;
      var pts = all.filter(function (p) { return p.t >= from; });
      if (pts.length < 2) pts = all.slice();
      // carry the last recorded value before the window to the window start, so the period starts at the window edge
      if (pts.length && pts[0].t > from && from > all[0].t) {
        var prev = null;
        for (var i = 0; i < all.length; i++) { if (all[i].t < from) prev = all[i]; else break; }
        if (prev) pts = [{ t: from, v: prev.v }].concat(pts);
      }
      state.series[tf.k] = pts.map(function (p) { return { t: p.t, v: p.v }; });
      state.errors[tf.k] = null;
    });
  }
  async function loadTf(tfk) {
    if (paper.busy) return;
    paper.busy = true;
    try {
      await paperLoadBundled();
      await paperLoadLive().catch(function (e) { paper.err = String(e && e.message || e); });
      paperBuildSeries();
      render();
      await paperLoadRevisions().catch(function () {});
      await paperLoadLive().catch(function (e) { paper.err = String(e && e.message || e); });
      paperBuildSeries();
      paper.err = null;
    } catch (e) {
      state.errors[tfk] = String(e && e.message || e);
    } finally {
      paper.busy = false;
      render();
    }
  }
  async function refreshLive() {
    try {
      await paperLoadLive();
      paperBuildSeries();
      render();
    } catch (e) { /* keep last good value */ }
  }

  // Jason: 24H view live in real time — re-mark the actual open positions to fresh spot prices every ~2s.
  paper.ticks = [];
  var rtBusy = false;
  async function realtimeTick() {
    if (rtBusy || !paper.desk) return;
    rtBusy = true;
    try {
      var d = paper.desk;
      if (bspCorruptSnapshot(d)) return;
      var snapKey = String(d.updated_at_iso || "");
      if (paper.tickSnap !== snapKey) { paper.tickSnap = snapKey; paper.ticks = []; }
      var syms = {};
      deskPositions(d).forEach(function (ps) {
        var sy = String(ps.pair || ps.symbol || "").split(/[\/-]/)[0].toUpperCase();
        if (sy) syms[sy] = 1;
      });
      var px = {}, got = 0;
      var list = Object.keys(syms);
      // One batched Kraken public ticker call (CORS-enabled) instead of one request per coin.
      try {
        var kr = await timedFetch("https://api.kraken.com/0/public/Ticker?pair=" + list.map(function (sy) { return (sy === "BTC" ? "XBT" : sy) + "USD"; }).join(","), 4000);
        if (kr.ok) {
          var kj = await kr.json();
          var res = (kj && kj.result) || {};
          list.forEach(function (sy) {
            var base = sy === "BTC" ? "XBT" : sy === "DOGE" ? "XDG" : sy;
            for (var k in res) {
              var kk = k.replace(/^X/, "").replace(/^X/, "");
              if (k === sy + "USD" || k === base + "USD" || kk === base + "USD" || k === "X" + base + "ZUSD" || k === base + "ZUSD") {
                var v = Number(res[k].c && res[k].c[0]);
                if (v > 0) { px[sy] = v; got++; }
                break;
              }
            }
          });
        }
      } catch (e) {}
      // Coinbase spot fallback for any coin Kraken did not return.
      await Promise.all(list.filter(function (sy) { return !(px[sy] > 0); }).map(async function (sy) {
        try {
          var rr = await timedFetch("https://api.coinbase.com/v2/prices/" + sy + "-USD/spot", 4000);
          if (rr.ok) { var j = await rr.json(); var v = Number(j.data.amount); if (v > 0) { px[sy] = v; got++; } }
        } catch (e) {}
      }));
      if (!got) return;
      Object.keys(px).forEach(function (k) { opState.px[k] = px[k]; });
      var ov = unrealizedPnl(d, opState.px);
      if (!(ov.positions > 0) && !(d.bots && d.bots.length)) return;
      var now = Math.floor(Date.now() / 1000);
      var v2 = Math.round(ov.total * 100) / 100;
      if (bspCorruptValue(v2)) return;
      paper.ticks.push({ t: now, v: v2, live: true });
      if (paper.ticks.length > 1800) paper.ticks = paper.ticks.slice(-1800);
      paper.rtV = v2;
      paper.rtAt = new Date();
      paperBuildSeries();
      if (state.tf === "24H" || true) render();
      renderB5();
    } finally { rtBusy = false; }
  }

  var root, ui = {};
  function build() {
    root = el("div");
    root.id = "lb-graph";
    root.setAttribute("data-balance-graph", "paper-desk");
    root.setAttribute("aria-label", "Unrealized P&L");
    var st = el("style"); st.textContent = css; root.appendChild(st);
    ui.pill = el("div", "lb-pill");
    ui.dot = el("span", "lb-live-dot");
    ui.pill.appendChild(ui.dot);
    ui.pill.appendChild(document.createTextNode("Unrealized P&L"));
    root.appendChild(ui.pill);
    var row = el("div", "lb-balrow");
    ui.bal = el("div", "lb-bal", "—");
    row.appendChild(ui.bal);
    ui.eye = el("button", "lb-eye");
    ui.eye.type = "button";
    ui.eye.setAttribute("aria-label", "Hide or show balance");
    row.appendChild(ui.eye);
    root.appendChild(row);
    ui.delta = el("div", "lb-delta");
    root.appendChild(ui.delta);
    ui.kept = el("div", "lb-kept"); ui.kept.id = "lb-profits-kept"; root.appendChild(ui.kept);
    ui.sub = el("div", "lb-sub");
    root.appendChild(ui.sub);
    ui.chart = el("div", "lb-chart");
    ui.svg = svgEl("svg", { preserveAspectRatio: "none" });
    ui.chart.appendChild(ui.svg);
    ui.hi = el("div", "lb-hi");
    ui.lo = el("div", "lb-lo");
    ui.chart.appendChild(ui.hi);
    ui.chart.appendChild(ui.lo);
    ui.msg = el("div", "lb-msg");
    ui.msg.style.display = "none";
    ui.chart.appendChild(ui.msg);
    root.appendChild(ui.chart);
    // Live tick strip: last ~3 minutes of real 2-second live marks, tightly auto-scaled so movement is visible.
    ui.live = el("div", "lb-live");
    ui.liveHead = el("div", "lb-live-h");
    ui.liveDot = el("span", "lb-live-dot");
    ui.liveHead.appendChild(ui.liveDot);
    ui.liveLbl = el("span", "", "LIVE TICKS · REAL-TIME");
    ui.liveHead.appendChild(ui.liveLbl);
    ui.liveVal = el("span", "lb-live-v", "");
    ui.liveHead.appendChild(ui.liveVal);
    ui.live.appendChild(ui.liveHead);
    ui.liveSvg = svgEl("svg", { preserveAspectRatio: "none" });
    ui.live.appendChild(ui.liveSvg);
    root.appendChild(ui.live);
    ui.clock = el("div", "lb-clock");
    root.appendChild(ui.clock);
    ui.tfs = el("div", "lb-tfs");
    TFS.forEach(function (t) {
      var b = el("button", "", t.label);
      b.type = "button";
      b.setAttribute("data-tf", t.k);
      b.addEventListener("click", function () {
        state.tf = t.k; state.scrub = null;
        if (!state.series[t.k]) loadTf(t.k);
        render();
      });
      ui.tfs.appendChild(b);
    });
    root.appendChild(ui.tfs);
    ui.eye.addEventListener("click", function () { state.hidden = !state.hidden; render(); });
    wireScrub();
    if (window.ResizeObserver) new ResizeObserver(function () { render(); }).observe(ui.chart);
  }

  var EYE_ON = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE_OFF = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19C5 19 1 12 1 12a21.8 21.8 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-3.22 4.31M1 1l22 22"/></svg>';

  function geom() {
    var W = ui.chart.clientWidth || 300, H = ui.chart.clientHeight || 200;
    return { W: W, H: H, top: 26, bot: 26 };
  }
  function xy(pts, g) {
    var vs = pts.map(function (p) { return p.v; });
    var mn = Math.min.apply(null, vs), mx = Math.max.apply(null, vs);
    var pad = (mx - mn) * 0.08 || Math.abs(mx) * 0.01 || 1;
    mn -= pad; mx += pad;
    var t0 = pts[0].t, t1 = pts[pts.length - 1].t;
    return pts.map(function (p) {
      return {
        x: t1 > t0 ? ((p.t - t0) / (t1 - t0)) * g.W : 0,
        y: g.top + (1 - (p.v - mn) / (mx - mn)) * (g.H - g.top - g.bot)
      };
    });
  }
  function smoothPath(P) {
    if (!P.length) return "";
    var d = "M" + P[0].x.toFixed(2) + "," + P[0].y.toFixed(2);
    for (var i = 0; i < P.length - 1; i++) {
      var p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      var c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
      var c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
      d += "C" + c1x.toFixed(2) + "," + c1y.toFixed(2) + " " + c2x.toFixed(2) + "," + c2y.toFixed(2) + " " + p2.x.toFixed(2) + "," + p2.y.toFixed(2);
    }
    return d;
  }

  function render() {
    if (!root) return;
    var tf = state.tf, pts = state.series[tf];
    [].forEach.call(ui.tfs.children, function (b) { b.classList.toggle("on", b.getAttribute("data-tf") === tf); });
    ui.eye.innerHTML = state.hidden ? EYE_OFF : EYE_ON;
    var hold = ACCOUNT.holdings.map(function (h) { return h.qty + " " + h.sym; }).join(" + ");
    var st0 = paper.startT ? new Date(paper.startT * 1000).toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " PT" : "";
    ui.sub.textContent = "Recorded unrealized P&L of open positions (all desks)" + (paper.count ? " · " + paper.count + " open" : "") + (st0 ? " · desk history from " + st0 : "") + (paper.feedPt ? " · desk feed " + paper.feedPt : "");

    while (ui.svg.firstChild) ui.svg.removeChild(ui.svg.firstChild);
    if (!pts) {
      ui.msg.style.display = "flex";
      ui.msg.textContent = state.errors[tf] ? "Balance history unavailable (" + state.errors[tf] + ")" : "Loading live balance…";
      ui.hi.textContent = ""; ui.lo.textContent = "";
      if (!ui.bal.textContent || ui.bal.textContent === "—") ui.bal.textContent = "—";
      return;
    }
    ui.msg.style.display = "none";
    var g = geom();
    ui.svg.setAttribute("viewBox", "0 0 " + g.W + " " + g.H);
    var P = xy(pts, g);
    var start = pts[0].v, last = pts[pts.length - 1].v;
    var idx = state.scrub;
    var cur = idx == null ? last : pts[idx].v;
    var up = (idx == null ? last : cur) - start >= 0;
    var col = up ? "#00ff66" : "#ff3b5c";

    var defs = svgEl("defs", {});
    var lg = svgEl("linearGradient", { id: "lb-grad", x1: "0", y1: "0", x2: "0", y2: "1" });
    lg.appendChild(svgEl("stop", { offset: "0%", "stop-color": col, "stop-opacity": "0.38" }));
    lg.appendChild(svgEl("stop", { offset: "100%", "stop-color": col, "stop-opacity": "0" }));
    defs.appendChild(lg);
    var fg = svgEl("filter", { id: "lb-glow", x: "-20%", y: "-20%", width: "140%", height: "140%" });
    fg.appendChild(svgEl("feGaussianBlur", { stdDeviation: "2.2", result: "b" }));
    var fm = svgEl("feMerge", {}); fm.appendChild(svgEl("feMergeNode", { in: "b" })); fm.appendChild(svgEl("feMergeNode", { in: "SourceGraphic" }));
    fg.appendChild(fm); defs.appendChild(fg);
    ui.svg.appendChild(defs);

    var line = smoothPath(P);
    ui.svg.appendChild(svgEl("path", { d: line + "L" + g.W + "," + g.H + " L0," + g.H + " Z", fill: "url(#lb-grad)", stroke: "none" }));
    ui.svg.appendChild(svgEl("path", { d: line, fill: "none", stroke: col, "stroke-width": "2.2", "stroke-linejoin": "round", "stroke-linecap": "round", filter: "url(#lb-glow)", "vector-effect": "non-scaling-stroke" }));

    // high / low labels
    var iMax = 0, iMin = 0;
    pts.forEach(function (p, i) { if (p.v > pts[iMax].v) iMax = i; if (p.v < pts[iMin].v) iMin = i; });
    ui.hi.textContent = fmtUsd(pts[iMax].v);
    ui.lo.textContent = fmtUsd(pts[iMin].v);
    ui.hi.style.top = Math.max(0, P[iMax].y - 20) + "px";
    ui.lo.style.top = Math.min(g.H - 16, P[iMin].y + 6) + "px";

    if (idx != null) {
      var px = P[idx].x, py = P[idx].y;
      ui.svg.appendChild(svgEl("line", { x1: px, y1: 0, x2: px, y2: g.H, stroke: "#b9ffd0", "stroke-width": "1", "stroke-dasharray": "3 3", opacity: "0.8" }));
      ui.svg.appendChild(svgEl("circle", { cx: px, cy: py, r: 9, fill: col, opacity: "0.25" }));
      ui.svg.appendChild(svgEl("circle", { cx: px, cy: py, r: 4.5, fill: col, stroke: "#eafff1", "stroke-width": "1.5" }));
    } else {
      var lp = P[P.length - 1];
      var lpulse = svgEl("circle", { cx: lp.x, cy: lp.y, r: 5, fill: col, opacity: "0.35" });
      lpulse.appendChild(svgEl("animate", { attributeName: "r", values: "4;11;4", dur: "1.4s", repeatCount: "indefinite" }));
      lpulse.appendChild(svgEl("animate", { attributeName: "opacity", values: "0.5;0.05;0.5", dur: "1.4s", repeatCount: "indefinite" }));
      ui.svg.appendChild(lpulse);
      ui.svg.appendChild(svgEl("circle", { cx: lp.x, cy: lp.y, r: 3.5, fill: col }));
    }

    // readout
    if (state.hidden) {
      ui.bal.textContent = "••••••";
    } else {
      ui.bal.textContent = fmtUsd(cur);
    }
    var dv = cur - start;
    var cls = dv >= 0 ? "lb-up" : "lb-down";
    ui.delta.innerHTML = "";
    var s1 = el("span", cls, state.hidden ? "••••" : fmtSigned(dv));
    ui.delta.appendChild(s1);
    ui.delta.appendChild(el("span", "lb-tf", "\u00b7\u00a0" + (tf === "All" ? "ALL" : tf) + "\u00a0"));
    if (idx != null) {
      var prev = idx > 0 ? pts[idx - 1].v : pts[0].v;
      var dir = cur - prev;
      var arrow = dir > 0 ? "▲" : dir < 0 ? "▼" : "▬";
      ui.delta.appendChild(el("span", "lb-when " + (dir >= 0 ? "lb-up" : "lb-down"), arrow));
      ui.delta.appendChild(el("span", "lb-when", fmtTime(pts[idx].t, tf)));
    } else {
      ui.delta.appendChild(el("span", "lb-when", "LIVE · " + fmtTime(pts[pts.length - 1].t, "1W")));
    }
    root.setAttribute("data-scrub", idx == null ? "off" : String(idx));
    root.setAttribute("data-tf-active", tf);
    updateClock();
    renderLiveStrip();
  }

  function ptClock(d) {
    return d.toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", year: "numeric" }) + " · " +
      d.toLocaleString("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit", second: "2-digit" }) + " PT";
  }
  function updateClock() {
    if (!ui.clock) return;
    var pts = state.series[state.tf];
    var txt;
    if (state.scrub != null && pts && pts[state.scrub]) {
      txt = "SCRUB · " + ptClock(new Date(pts[state.scrub].t * 1000)) + " · " + (state.hidden ? "••••" : fmtUsd(pts[state.scrub].v));
    } else {
      txt = "LIVE · " + ptClock(new Date());
      if (paper.rtAt) txt += " · Last tick " + paper.rtAt.toLocaleString("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit", second: "2-digit" }) + " PT";
    }
    if (ui.clock.textContent !== txt) ui.clock.textContent = txt;
  }
  function renderLiveStrip() {
    if (!ui.liveSvg) return;
    var svg = ui.liveSvg;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var now = Math.floor(Date.now() / 1000);
    var ticks = paper.ticks.filter(function (t) { return t.t >= now - 180 && !bspCorruptValue(t.v); });
    if (!ticks.length && paper.rtV != null) ticks = [{ t: now, v: paper.rtV }];
    var W = ui.live.clientWidth ? ui.live.clientWidth - 16 : 300, H = 64;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    if (!ticks.length) return;
    var vs = ticks.map(function (t) { return t.v; });
    var mn = Math.min.apply(null, vs), mx = Math.max.apply(null, vs);
    var pad = Math.max((mx - mn) * 0.25, Math.abs(mx) * 0.00005, 0.5);
    mn -= pad; mx += pad;
    var nT = ticks.length;
    var P = ticks.map(function (t, i) { return { x: nT > 1 ? (i / (nT - 1)) * (W - 14) : W - 14, y: 6 + (1 - (t.v - mn) / (mx - mn)) * (H - 12) }; });
    if (P.length === 1) P.unshift({ x: 0, y: P[0].y });
    var d = P.map(function (p, i) { return (i ? "L" : "M") + p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ");
    var up = ticks[ticks.length - 1].v >= ticks[0].v;
    var col = up ? "#00ff66" : "#ff3b5c";
    svg.appendChild(svgEl("path", { d: d, fill: "none", stroke: col, "stroke-width": "2", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }));
    var lp = P[P.length - 1];
    var pulse = svgEl("circle", { cx: lp.x, cy: lp.y, r: 5, fill: col, opacity: "0.35" });
    pulse.appendChild(svgEl("animate", { attributeName: "r", values: "4;10;4", dur: "1.4s", repeatCount: "indefinite" }));
    svg.appendChild(pulse);
    svg.appendChild(svgEl("circle", { cx: lp.x, cy: lp.y, r: 3.5, fill: col, stroke: "#eafff1", "stroke-width": "1" }));
    var last = ticks[ticks.length - 1].v, first = ticks[0].v, dv = last - first;
    ui.liveVal.textContent = (state.hidden ? "••••" : fmtUsd(last)) + "  " + (dv >= 0 ? "+" : "-") + "$" + Math.abs(dv).toFixed(2) + " · " + ticks.length + " ticks";
    ui.liveVal.style.color = col;
  }
  setInterval(function () { updateClock(); }, 1000);

  function nearestIdx(clientX) {
    var pts = state.series[state.tf];
    if (!pts) return null;
    var r = ui.chart.getBoundingClientRect();
    var x = Math.max(0, Math.min(r.width, clientX - r.left));
    var P = xy(pts, geom());
    var best = 0, bd = Infinity;
    for (var i = 0; i < P.length; i++) { var d = Math.abs(P[i].x - x); if (d < bd) { bd = d; best = i; } }
    return best;
  }
  function setScrub(clientX) {
    var i = nearestIdx(clientX);
    if (i == null) return;
    if (state.scrub !== i) { state.scrub = i; render(); }
  }
  function endScrub() { if (state.scrub != null) { state.scrub = null; render(); } }

  function wireScrub() {
    var c = ui.chart;
    var down = null, active = false;
    c.addEventListener("pointerdown", function (e) {
      down = { x: e.clientX, y: e.clientY, type: e.pointerType, id: e.pointerId };
      if (e.pointerType === "mouse") { active = true; setScrub(e.clientX); }
    });
    c.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse" && !down) { setScrub(e.clientX); return; }
      if (!down) { if (e.pointerType === "mouse") setScrub(e.clientX); return; }
      var dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!active) {
        if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
          active = true;
          try { c.setPointerCapture(down.id); } catch (err) {}
        } else if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
          down = null; return; // vertical scroll: leave it alone
        } else return;
      }
      if (e.cancelable) e.preventDefault();
      setScrub(e.clientX);
    });
    function up() { down = null; active = false; endScrub(); }
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
    c.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { down = null; active = false; endScrub(); } });
    // Long-press then drag on touch: start scrubbing in place.
    var lp = null;
    c.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      var t = e.touches[0];
      lp = setTimeout(function () { active = true; down = down || { x: t.clientX, y: t.clientY, type: "touch" }; setScrub(t.clientX); }, 220);
    }, { passive: true });
    c.addEventListener("touchmove", function (e) {
      if (lp) { clearTimeout(lp); lp = null; }
      if (active && e.cancelable) e.preventDefault();
    }, { passive: false });
    c.addEventListener("touchend", function () { if (lp) { clearTimeout(lp); lp = null; } endScrub(); }, { passive: true });
  }


  function renderKept() {
    if (!ui.kept) return;
    var d = paper.desk, k = d && d.profits_kept;
    if (!k || typeof k.total_usd !== "number") { ui.kept.textContent = ""; return; }
    ui.kept.innerHTML = "";
    ui.kept.appendChild(document.createTextNode("Profits Kept"));
    var b = el("b", "", fmtUsd(k.total_usd));
    ui.kept.appendChild(b);
  }

  // ---- TOTAL VALUE OF OPEN POSITIONS card: bottom-right of Pie Charts & Summary Charts (#12), next to the listings pie ----
  var opRow = null, opUi = {}, opState = { desk: null, px: {}, at: null, err: null };
  var GIST = "https://gist.githubusercontent.com/jschnepple-hash/4f9dc9ac03d3859eef9281fc57c7abb7/raw/live-desk-state.json";
  function buildOpen() {
    opRow = el("div"); opRow.id = "lb-open-row";
    var st = el("style"); st.textContent = css; opRow.appendChild(st);
    var card = el("div"); card.id = "lb-open"; card.setAttribute("data-open-positions-total", "1");
    opUi.k = el("div", "k", "Unrealized P&L");
    opUi.v = el("div", "v", "Syncing live\u2026");
    opUi.s1 = el("div", "s"); opUi.s2 = el("div", "s"); opUi.s3 = el("div", "s");
    [opUi.k, opUi.v, opUi.s1, opUi.s2, opUi.s3].forEach(function (x) { card.appendChild(x); });
    opRow.appendChild(card);
    renderOpen();
  }
  function positionsOf(feed) {
    var out = [];
    (feed.bots || []).forEach(function (bt) {
      var primary = Array.isArray(bt.positions) ? bt.positions : [];
      var secondary = Array.isArray(bt.open_positions) ? bt.open_positions : [];
      var ps = primary.length ? primary : secondary;
      ps.forEach(function (ps1) { if (ps1 && typeof ps1 === "object") out.push({ bot: bt, p: ps1 }); });
    });
    return out;
  }
  function timedFetch(url, ms) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 8000);
    return fetch(url, ctl ? { cache: "no-store", signal: ctl.signal } : { cache: "no-store" }).finally(function () { clearTimeout(t); });
  }
  async function loadOpen() {
    try {
      var r = await timedFetch(GIST + "?t=" + Date.now(), 10000);
      if (!r.ok) throw new Error("desk feed " + r.status);
      opState.desk = await r.json();
      opState.err = null;
    } catch (e) { if (!opState.desk) opState.err = String(e && e.message || e); }
    renderOpen();
    if (!opState.desk) return;
    var syms = {};
    positionsOf(opState.desk).forEach(function (x) { var s = String(x.p.pair || x.p.symbol || "").split(/[\/-]/)[0].toUpperCase(); if (s) syms[s] = 1; });
    await Promise.all(Object.keys(syms).map(async function (s) {
      try { var rr = await timedFetch("https://api.coinbase.com/v2/prices/" + s + "-USD/spot", 8000); if (rr.ok) { var j = await rr.json(); var v = Number(j.data.amount); if (v > 0) opState.px[s] = v; } } catch (e) {}
    }));
    opState.at = new Date();
    renderOpen();
  }
  function usd2(v) { return "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function renderOpen() {
    renderB5();
    if (!opRow) return;
    var d = opState.desk;
    if (!d) { opUi.v.textContent = opState.err ? "Unavailable" : "Syncing live\u2026"; opUi.s1.textContent = opState.err || ""; return; }
    var list = positionsOf(d);
    var total = 0, paper = 0, liveN = 0, bots = {};
    list.forEach(function (x) {
      var ps = x.p;
      var sym = String(ps.pair || ps.symbol || "").split(/[\/-]/)[0].toUpperCase();
      var pnl1 = posPnl(ps, opState.px[sym] || 0);
      if (pnl1 == null || !isFinite(pnl1)) return;
      total += pnl1; bots[x.bot.id || x.bot.name] = 1;
      var venue = String(x.bot.venue || "");
      if (/live/i.test(venue) && !/paper/i.test(venue)) liveN++; else paper++;
    });
    var pnl = total;
    opUi.v.textContent = signedUsd(total, 2);
    opUi.v.style.color = total > 0 ? "#00ff66" : total < 0 ? "#ff3b5c" : "#eafff1";
    opUi.s1.innerHTML = "";
    opUi.s1.appendChild(document.createTextNode(list.length + " open positions \u00b7 " + Object.keys(bots).length + " bots holding \u00b7 MTM "));
    var pb = el("b", "", (pnl >= 0 ? "+$" : "-$") + Math.abs(pnl).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
    pb.style.color = pnl >= 0 ? "#00ff66" : "#ff3b5c";
    opUi.s1.appendChild(pb);
    opUi.s2.textContent = "Paper " + paper + " \u00b7 Live-money " + liveN + " \u00b7 desk mode " + (d.mode || "PAPER");
    var t = opState.at ? opState.at.toLocaleTimeString("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit", second: "2-digit" }) + " PT" : "";
    opUi.s3.textContent = "Marked to live Coinbase prices \u00b7 desk feed " + (d.updated_at_pt || "") + " \u00b7 updated " + t;
    opRow.setAttribute("data-total", total.toFixed(2));
    opRow.setAttribute("data-count", String(list.length));
  }
  // ---- Jason-approved: 4th KPI box "Open Positions Value" inside Box #5 > ACTIVE ACCOUNTS, under the 4 legend rows ----
  var b5 = null, b5Ui = {};
  function buildB5() {
    b5 = document.createElement("div");
    b5.id = "lb-b5-openval";
    b5.className = "hv-tile";
    b5.setAttribute("data-open-positions-value", "1");
    b5Ui.k = el("div", "hv-tile-k", "Unrealized P&L");
    b5Ui.v = el("div", "hv-tile-v", "\u2026");
    b5Ui.s = el("div", "hv-tile-s", "");
    b5.appendChild(b5Ui.k); b5.appendChild(b5Ui.v); b5.appendChild(b5Ui.s);
  }
  function cleanupOldOpenCard() {
    // remove the earlier duplicate card from #12 and restore #12's original 3-column grid
    document.querySelectorAll("#lb-open-row").forEach(function (n) { n.remove(); });
    document.querySelectorAll(".td-charts-row.lb-open-grid").forEach(function (n) { n.classList.remove("lb-open-grid"); });
    opRow = null;
  }
  function placeOpen() {
    cleanupOldOpenCard();
    var legend = document.querySelector('[data-drop="hefe"] .hv-acct-legend');
    if (!legend) return;
    if (!b5) buildB5();
    if (b5.parentElement !== legend || legend.firstElementChild !== b5) legend.insertBefore(b5, legend.firstElementChild);
    // match the top KPI tiles exactly (width / height / border colour)
    var tiles = document.querySelectorAll('[data-drop="hefe"] .hv-tiles .hv-tile');
    var ref = tiles[2] || tiles[0];
    if (ref) {
      var rr = ref.getBoundingClientRect();
      b5.classList.toggle("lb-narrow", rr.width > 0 && rr.width < 170);
      if (rr.width > 0) {
        b5.style.width = Math.round(rr.width) + "px";
        b5.style.minHeight = Math.round(rr.height) + "px";
      }
      var bc = ref.style.borderColor || getComputedStyle(ref).borderColor;
      if (bc && b5.style.borderColor !== bc) b5.style.borderColor = bc;
      b5.style.background = getComputedStyle(ref).backgroundColor;
      b5.style.boxShadow = getComputedStyle(ref).boxShadow;
    }
    renderB5();
  }
  function renderB5() {
    if (!b5) return;
    var d = opState.desk;
    if (!d) { b5Ui.v.textContent = opState.err ? "n/a" : "\u2026"; return; }
    // All desks, same count as the Active Paper Equity and Unrealized P&L tiles.
    var list = deskPositions(d).map(function (ps) { return { p: ps }; });
    var total = 0, count = 0, L = 0, S = 0;
    list.forEach(function (x) {
      var ps = x.p;
      var sym = String(ps.pair || ps.symbol || "").split(/[\/-]/)[0].toUpperCase();
      var pnl1 = posPnl(ps, opState.px[sym] || 0);
      if (pnl1 == null || !isFinite(pnl1)) return;
      total += pnl1; count++;
      if (/short/i.test(String(ps.side || ""))) S++; else L++;
    });
    var vt = signedUsd(total, 2);
    if (b5Ui.v.textContent !== vt) b5Ui.v.textContent = vt;
    b5Ui.v.style.color = total > 0 ? "#00ff66" : total < 0 ? "#ff3b5c" : "#eafff1";
    var st = count + " OPEN \u00b7 " + L + "L / " + S + "S \u00b7 ALL DESKS";
    if (b5Ui.s.textContent !== st) b5Ui.s.textContent = st;
    b5.setAttribute("data-total", total.toFixed(2));
  }


  // ---- Box #7: Screen 1 / Screen 2 full-page expand ----
  var fsCss = [
    ".lb-fs-badge{display:inline-flex;align-items:center;gap:4px;margin-left:8px;padding:2px 8px;border-radius:999px;border:1px solid rgba(0,255,102,0.55);background:rgba(0,255,102,0.08);color:#9dffbf;font:700 10px/1.4 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.8px;cursor:pointer;vertical-align:middle;white-space:nowrap;}",
    "[data-lb-screen]{cursor:pointer;}",
    "#lb-fs{position:fixed;inset:0;z-index:9998;background:#030804;pointer-events:none;}",
    "#lb-fs-close{pointer-events:auto;position:fixed;top:12px;right:12px;z-index:10001;padding:10px 18px;border-radius:10px;border:2px solid #00ff66;background:#07120a;color:#eafff1;font:800 15px/1 'JetBrains Mono',ui-monospace,monospace;letter-spacing:1px;cursor:pointer;box-shadow:0 0 14px rgba(0,255,102,0.6);}",
    "#lb-fs-title{position:fixed;top:18px;left:14px;z-index:10001;color:#00ff66;font:800 14px/1.2 'JetBrains Mono',ui-monospace,monospace;letter-spacing:1px;max-width:calc(100vw - 170px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    "body.lb-fs-open [data-lb-full]{position:fixed !important;inset:0 !important;z-index:9999 !important;overflow:auto !important;background:#07120a !important;padding:64px 14px 14px !important;flex:1 1 auto;display:flex !important;flex-direction:column;width:100% !important;max-width:none !important;margin:0 !important;box-sizing:border-box;min-height:0;}",
    "body.lb-fs-open [data-lb-full] select{max-width:100% !important;}",
    "body.lb-fs-open [data-lb-full] label{max-width:100% !important;display:flex;flex-wrap:wrap;align-items:center;gap:6px;}",
    "body.lb-fs-open [data-lb-full] canvas{width:100% !important;flex:1 1 auto;height:auto !important;min-height:240px;max-height:calc(100vh - 330px);object-fit:fill;}",
    "body.lb-fs-open [data-lb-full] .lb-fs-badge{display:none;}"
  ].join("\n");
  var fs = { panel: null, ph: null, overlay: null, scrollY: 0 };

  function screenPanels() {
    var c = document.querySelector('[data-drop="candles"]');
    var out = [];
    var hs = document.querySelectorAll("h2");
    hs.forEach(function (h) {
      var t = (h.textContent || "").trim();
      if (/^Screen [12]\b/.test(t)) {
        var p = h.closest(".td-panel");
        if (p && !p.closest('[data-drop="hefe"]')) out.push({ panel: p, h: h, n: t.slice(7, 8) });
      }
    });
    return out;
  }
  function decorateScreens() {
    screenPanels().forEach(function (s) {
      if (s.panel.getAttribute("data-lb-screen") !== s.n) s.panel.setAttribute("data-lb-screen", s.n);
      if (!s.h.querySelector(".lb-fs-badge")) {
        var b = document.createElement("span");
        b.className = "lb-fs-badge";
        b.setAttribute("role", "button");
        b.textContent = "\u26f6 FULL PAGE \u00b7 TAP TO EXPAND";
        s.h.appendChild(b);
      }
    });
  }
  function openFull(panel) {
    if (fs.panel) return;
    if (!document.getElementById("lb-fs-style")) { var st = document.createElement("style"); st.id = "lb-fs-style"; st.textContent = fsCss; document.head.appendChild(st); }
    fs.panel = panel;
    fs.scrollY = window.scrollY;
    // Keep the panel in its React tree (so the coin selector keeps working); CSS turns it into a full-viewport overlay.
    panel.setAttribute("data-lb-full", "1");
    var title = document.createElement("div"); title.id = "lb-fs-title"; title.className = "lb-fs-title";
    fs.titleEl = title;
    var close = document.createElement("button"); close.type = "button"; close.id = "lb-fs-close"; close.className = "lb-fs-close"; close.textContent = "\u2715 CLOSE"; close.setAttribute("aria-label", "Close full-page screen");
    close.addEventListener("click", function (e) { e.stopPropagation(); closeFull(); });
    document.body.appendChild(title);
    document.body.appendChild(close);
    document.body.classList.add("lb-fs-open");
    document.body.style.overflow = "hidden";
    fs.closeBtn = close;
    syncFsTitle();
    try { close.focus({ preventScroll: true }); } catch (e) {}
    setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 50);
  }
  function syncFsTitle() {
    if (!fs.panel || !fs.titleEl) return;
    var h = fs.panel.querySelector("h2"); if (!h) return;
    var t = (h.textContent || "").replace(/⛶ FULL PAGE · TAP TO EXPAND/, "").trim().toUpperCase() + " · FULL PAGE";
    if (fs.titleEl.textContent !== t) fs.titleEl.textContent = t;
  }
  function closeFull() {
    if (!fs.panel) return;
    fs.panel.removeAttribute("data-lb-full");
    if (fs.titleEl) fs.titleEl.remove();
    if (fs.closeBtn) fs.closeBtn.remove();
    document.body.classList.remove("lb-fs-open");
    document.body.style.overflow = "";
    fs.panel = null; fs.overlay = null; fs.titleEl = null; fs.closeBtn = null;
    window.scrollTo(0, fs.scrollY);
    setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 50);
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (fs.panel) return; // already open; selector inside overlay works normally
    var panel = t.closest('[data-lb-screen]');
    if (!panel) return;
    if (t.closest("select, option, label, button, a, input")) return; // coin dropdown and coin buttons keep working
    openFull(panel);
  }, false);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && fs.panel) closeFull(); });

  function removeBox2() {
    // Jason: remove yellow Box #2 (motto quote box above #3 Jump To)
    document.querySelectorAll('.td-motto-below[data-secnum="2"], .td-wrap > .td-motto-below').forEach(function (n) { n.remove(); });
  }

  function setBadge(elm, txt) {
    if (!elm) return;
    if (getComputedStyle(elm).position === "static") elm.style.position = "relative";
    var b = null;
    for (var k = elm.firstElementChild; k; k = k.nextElementSibling) if (k.classList && k.classList.contains("td-secnum")) { b = k; break; }
    if (!b) { b = document.createElement("span"); b.className = "td-secnum"; b.setAttribute("aria-hidden", "true"); elm.insertBefore(b, elm.firstChild); }
    if (b.textContent !== txt) b.textContent = txt;
  }
  function fixNumbers() {
    // Jason: #1 masthead, #2 Jump To, #3 graph, #5 El Hefe (moved above #4), #4 KPI grid, #6 floor, #7+ back to original numbers.
    if (!root || !root.parentElement) return;
    setBadge(root, "#3");
    root.setAttribute("data-secnum", "3");
    if (document.querySelector(".td-motto-below")) return;
    var stats = document.querySelector(".td-stats.top") || document.querySelector(".td-stats");
    setBadge(stats, "#4");
    setBadge(document.querySelector('[data-drop="hefe"]'), "#6");
    setBadge(document.querySelector('[data-drop="floor"]'), "#5");
    var all = document.querySelectorAll("[data-secnum]");
    [].forEach.call(all, function (c) {
      if (c === root || c === stats || c.getAttribute("data-drop") === "hefe" || c.getAttribute("data-drop") === "floor") return;
      var n = parseInt(c.getAttribute("data-secnum"), 10);
      if (!(n >= 5)) return; // floor and everything below it: app number + 1 = original number
      var b = null;
      for (var k = c.firstElementChild; k; k = k.nextElementSibling) if (k.classList && k.classList.contains("td-secnum")) { b = k; break; }
      if (b && b.textContent !== "#" + (n + 1)) b.textContent = "#" + (n + 1);
    });
  }
  function moveHefe() {
    // Jason (Dec 21 10:54): put #4 KPI grid back between #3 graph and #5 El Hefe — restore the podium column to its original spot.
    var hefe = document.querySelector('[data-drop="hefe"]');
    var row = document.querySelector(".td-hefe-floor-row");
    if (!hefe || !row) return;
    var col = hefe.closest(".td-hefe-col") || hefe;
    if (col.parentElement === row) return;
    row.insertBefore(col, row.firstElementChild);
    col.style.marginBottom = "";
  }

  var radarAsked = 0;
  function placeRadar() {
    var cmd = document.querySelector(".td-cmdstation");
    var floorDrop = document.querySelector('[data-drop="floor"]');
    if (!cmd || !floorDrop || !floorDrop.contains(cmd)) return;
    var rowEl = document.getElementById("lb-radar-row");
    if (!rowEl) {
      rowEl = document.createElement("div");
      rowEl.id = "lb-radar-row";
      cmd.parentElement.insertBefore(rowEl, cmd);
      var slot = document.createElement("div");
      slot.id = "lb-radar-slot";
      rowEl.appendChild(slot);
      rowEl.appendChild(cmd);
    }
    if (cmd.parentElement !== rowEl) rowEl.appendChild(cmd);
    // Radar square: match the podium's rendered height, kept generous (220-260px) on tablet/desktop.
    var cmdH = Math.round(cmd.getBoundingClientRect().height);
    var rowW = rowEl.clientWidth || 0;
    var sz = 0;
    if (window.innerWidth < 640) {
      sz = Math.max(200, Math.min(220, rowW || 220));
    } else if (cmdH > 40) {
      sz = Math.max(220, Math.min(260, cmdH));
      if (rowW) sz = Math.min(sz, Math.max(160, rowW - 12 - 300));
    }
    if (sz > 40) {
      var cur = rowEl.style.getPropertyValue("--lb-radar-size");
      if (cur !== sz + "px") rowEl.style.setProperty("--lb-radar-size", sz + "px");
    }
    var slotEl = document.getElementById("lb-radar-slot");
    var stage = document.querySelector(".td-radar-stage");
    var panel = stage ? stage.closest(".td-panel") : null;
    if (panel && panel.parentElement !== slotEl) slotEl.appendChild(panel);
    if (slotEl && panel) {
      // Keep every blip label fully inside the radar square (edge blips like AI16Z/DRIFT would otherwise clip).
      var sr = slotEl.getBoundingClientRect();
      slotEl.querySelectorAll(".td-radar-blip").forEach(function (bp) {
        var br = bp.getBoundingClientRect();
        var ml = parseFloat(bp.style.marginLeft) || 0;
        var baseL = br.left - ml, baseR = br.right - ml;
        var shift = 0;
        if (baseR > sr.right - 4) shift = (sr.right - 4) - baseR;
        if (baseL + shift < sr.left + 4) shift = (sr.left + 4) - baseL;
        var want = Math.round(shift) + "px";
        if (bp.style.marginLeft !== want) bp.style.marginLeft = want;
      });
    }
    if (slotEl && !slotEl.querySelector(".lb-radar-title")) { var rt = document.createElement("div"); rt.className = "lb-radar-title"; rt.textContent = "FLOOR RADAR"; slotEl.appendChild(rt); }
    if (!panel && Date.now() - radarAsked > 3000) {
      radarAsked = Date.now();
      var wall = document.querySelector('[data-drop="wall"]');
      if (!wall) return;
      var btn = [].filter.call(wall.querySelectorAll("button"), function (x) { return /Floor Radar/i.test(x.textContent || ""); })[0];
      if (!btn) {
        var tg = wall.querySelector(".td-drop-toggle");
        if (tg && !/COLLAPSE/i.test(tg.textContent || "")) tg.click();
        return;
      }
      window.__lbAutoRadar = true;
      try { btn.click(); } finally { setTimeout(function () { window.__lbAutoRadar = false; }, 500); }
    }
  }

  function relayoutFloor() {
    // Jason (Dec 21 11:00): Command Station podium moves to the top of Trading Floor Bullpen (#6 -> new #5),
    // and the whole Trading Floor section moves above Active Accounts (new #6).
    var row = document.querySelector(".td-hefe-floor-row");
    var hefeCol = row && row.querySelector(":scope > .td-hefe-col");
    var floorCol = row && row.querySelector(":scope > .td-floor-col");
    var cmd = document.querySelector(".td-cmdstation");
    var floorDrop = document.querySelector('[data-drop="floor"]');
    if (!row || !floorCol || !floorDrop) return;
    if (cmd) {
      var wrap = floorDrop.querySelector(".td-floorwrap");
      var body = floorDrop.querySelector(".td-drop-body") || floorDrop;
      var rowEl0 = document.getElementById("lb-radar-row");
      if (wrap && wrap.parentElement) {
        if (rowEl0 && rowEl0.parentElement === wrap.parentElement) {
          if (rowEl0.nextElementSibling !== wrap) wrap.parentElement.insertBefore(rowEl0, wrap);
          if (cmd.parentElement !== rowEl0) rowEl0.appendChild(cmd);
        } else if (cmd.nextElementSibling !== wrap || cmd.parentElement !== wrap.parentElement) wrap.parentElement.insertBefore(cmd, wrap);
      } else if (cmd.parentElement !== body) body.appendChild(cmd);
      if (!cmd.__lbFloor) { cmd.__lbFloor = true; cmd.style.marginBottom = "10px"; }
    }
    if (row.firstElementChild !== floorCol) row.insertBefore(floorCol, row.firstElementChild);
    // badges: floor = #5, Active Accounts (hefe) = #6
    if (!document.querySelector(".td-motto-below")) {
      setBadge(floorDrop, "#5");
      setBadge(document.querySelector('[data-drop="hefe"]'), "#6");
    }
  }

  function place() {
    removeBox2();
    decorateScreens();
    syncFsTitle();
    placeOpen();
    var stats = document.querySelector(".td-stats.top") || document.querySelector(".td-stats");
    if (!stats) return false;
    if (!root) build();
    var jump = document.querySelector(".td-jump-box");
    if (!(root.parentElement === stats.parentElement && jump && root.previousElementSibling === jump)) {
      if (jump && jump.parentElement === stats.parentElement) jump.parentElement.insertBefore(root, jump.nextElementSibling);
      else stats.parentElement.insertBefore(root, stats);
    }
    moveHefe();
    setTimeout(fixNumbers, 0);
    relayoutFloor();
    placeRadar();
    return true;
  }


  var kpiCssDone = false;
  function ensureKpiCss() {
    if (kpiCssDone || document.getElementById("lb-upnl-kpi-css")) { kpiCssDone = true; return; }
    var st = document.createElement("style");
    st.id = "lb-upnl-kpi-css";
    st.textContent = '.td-stats.top [data-kpi="btc"] .tap,.td-stats.top [data-kpi="btc"] .s{display:none !important;}.td-stats.top [data-kpi="btc"] .td-kpi-sync.lb-kpi-shown{color:inherit !important;animation:none !important;}';
    document.head.appendChild(st);
    kpiCssDone = true;
  }
  // Positions in the same order as the tile's "Unrealized by position" list:
  // 26-bot desk positions first, then the separate spot desk.
  function tilePositions(d) {
    // deskPositions already adds the separate desks, so list only the 26-bot positions here.
    var out = deskPositions(d).filter(function (ps) { return !ps.separateDesk; }).map(function (ps) { return { ps: ps, spotDesk: false }; });
    var sp = (((d && d.bullpen) || {}).spot_desk || {}).positions || [];
    sp.forEach(function (p) {
      if (!p || typeof p !== "object") return;
      out.push({ spotDesk: true, ps: { pair: p.pair, side: p.side || "LONG", qty: p.qty, entry: p.entry, mark: p.mark, pnl: p.unreal } });
    });
    [["futures_desk", "futures"], ["market_intel_desk", "spot"]].forEach(function (desk) {
      ((((d && d.bullpen) || {})[desk[0]] || {}).positions || []).forEach(function (p) {
        if (!p || typeof p !== "object") return;
        out.push({ spotDesk: desk[1] === "spot", ps: { pair: p.pair, side: p.side || "LONG", qty: p.qty, entry: p.entry, mark: p.mark, pnl: p.pnl, size_usd: p.size_usd, venue: desk[1] } });
      });
    });
    return out;
  }
  function tilePnlList(d) {
    var px = opState.px || {};
    return tilePositions(d).map(function (x) {
      var sym = String(x.ps.pair || x.ps.symbol || "").split(/[\/-]/)[0].toUpperCase();
      var v = posPnl(x.ps, px[sym] || 0);
      var venue = x.spotDesk ? "spot" : (/fut|perp/i.test(String(x.ps.venue || "")) ? "futures" : null);
      return { v: v == null || !isFinite(v) ? null : v, venue: venue, sym: sym };
    });
  }
  function currentUpnl() {
    var d = paper.desk || opState.desk;
    if (!d) return null;
    var r = unrealizedPnl(d, opState.px || {});
    if (!r.positions && !(d.bots && d.bots.length)) return null;
    // Include the separate spot desk so the headline equals the listed positions.
    var total = 0;
    // Sum the cent-rounded position values so the headline equals the listed rows.
    tilePnlList(d).forEach(function (x) { if (x.v != null) total += Math.round(x.v * 100) / 100; });
    return Math.round(total * 100) / 100;
  }
  function setLeafText(elm, txt) {
    if (!elm) return;
    var tn = null;
    for (var i = 0; i < elm.childNodes.length; i++) if (elm.childNodes[i].nodeType === 3) { tn = elm.childNodes[i]; break; }
    if (tn) { if (tn.nodeValue !== txt) tn.nodeValue = txt; }
    else if (!elm.childNodes.length) elm.appendChild(document.createTextNode(txt));
  }
  function paintBreakdown() {
    var d = paper.desk || opState.desk;
    if (!d) return;
    var box = document.querySelector('.td-stats.top [data-kpi="btc"] .bsp-upnl-extra');
    if (!box) return;
    var head = null;
    for (var i = 0; i < box.children.length; i++) {
      var c = box.children[i];
      if (c.firstElementChild && /^Unrealized by position$/.test((c.firstElementChild.textContent || "").trim())) { head = c; break; }
    }
    if (!head) return;
    var list = tilePnlList(d);
    var rows = [], spotRow = null, futRow = null;
    for (var j = 1; j < head.children.length; j++) {
      var row = head.children[j];
      if (row.children.length !== 2) continue;
      var lab = (row.children[0].textContent || "").trim();
      if (/^Spot positions/.test(lab)) spotRow = row;
      else if (/^Futures positions/.test(lab)) futRow = row;
      else if (/^Desk feed/.test(lab)) continue;
      else rows.push(row);
    }
    if (rows.length !== list.length || !list.length) return;
    var spot = 0, fut = 0, botFutures = null;
    for (var k = 0; k < list.length; k++) {
      if (list[k].v == null) return;
    }
    // Bot venue comes from the feed's bot records, matching the breakdown's own split.
    var venues = [];
    (d.bots || []).forEach(function (bt) {
      var primary = Array.isArray(bt.positions) ? bt.positions : [];
      var secondary = Array.isArray(bt.open_positions) ? bt.open_positions : [];
      var l = primary.length ? primary : secondary;
      l.forEach(function (ps) { if (ps && typeof ps === "object") venues.push(/fut|perp/i.test(bt.venue || "") || /perp/i.test(bt.name || "") ? "futures" : "spot"); });
    });
    list.forEach(function (x, idx) {
      var v = Math.round(x.v * 100) / 100;
      var venue = idx < venues.length ? venues[idx] : (x.venue || "spot");
      if (venue === "futures") fut += v; else spot += v;
      var cell = rows[idx].children[1];
      setLeafText(cell, signedUsd(x.v, 2));
      var col = x.v < 0 ? "#ff5c8a" : "#39ff88";
      if (cell.style.color !== col) cell.style.color = col;
    });
    if (spotRow) setLeafText(spotRow.children[1], signedUsd(Math.round(spot * 100) / 100, 2));
    if (futRow) setLeafText(futRow.children[1], signedUsd(Math.round(fut * 100) / 100, 2));
  }
  // Update text React owns without detaching its nodes. Replacing children via
  // textContent made React's later removeChild of the td-kpi-sync span throw
  // NotFoundError, which blanked the page.
  function setReactText(node, txt) {
    if (!node) return;
    var sync = null;
    for (var i = 0; i < node.childNodes.length; i++) {
      var c = node.childNodes[i];
      if (c.nodeType === 1 && c.classList && c.classList.contains("td-kpi-sync")) { sync = c; break; }
    }
    if (sync) {
      if (sync.classList && !sync.classList.contains("lb-kpi-shown")) sync.classList.add("lb-kpi-shown");
      setReactText(sync, txt);
      return;
    }
    var textNode = null;
    for (var j = 0; j < node.childNodes.length; j++) {
      if (node.childNodes[j].nodeType === 3) { textNode = node.childNodes[j]; break; }
    }
    if (textNode) {
      if (textNode.nodeValue !== txt) textNode.nodeValue = txt;
      return;
    }
    if (!node.childNodes.length) node.appendChild(document.createTextNode(txt));
  }
  function paintKpi() {
    ensureKpiCss();
    var box = document.querySelector('.td-stats.top [data-kpi="btc"]');
    if (!box) return;
    var k = box.querySelector(".k");
    if (k && k.textContent !== "Unrealized P&L") setReactText(k, "Unrealized P&L");
    var v = box.querySelector(".v");
    var n = currentUpnl();
    if (!v || n == null) return;
    var txt = signedUsd(n, 2);
    if (v.textContent !== txt) setReactText(v, txt);
    var col = n > 0 ? "#00ff66" : n < 0 ? "#ff3b5c" : "#eafff1";
    if (v.style.color !== col) v.style.color = col;
    box.setAttribute("data-upnl", n.toFixed(2));
  }
  function paintExpanded() {
    var n = currentUpnl();
    if (n == null) return;
    var nodes = document.querySelectorAll(".td-wrap *");
    for (var i = 0; i < nodes.length; i++) {
      var e = nodes[i];
      if (e.children.length) continue;
      if (e.closest && (e.closest("#lb-graph") || e.closest("#lb-b5-openval") || e.closest('.td-stats.top [data-kpi="btc"]') || e.closest('[data-kpi="equity"]'))) continue;
      // Futures-only capital move (2026-12-31) put the Futures desk balance in the $11,xxx range; never rewrite account balances.
      if (e.closest && (e.closest('svg[aria-label="Account balance allocation bars"]') || e.closest('.hv-acct-legend') || e.closest('.hv-acct-donut'))) continue;
      var t = e.textContent || "";
      if (/total value of open positions/i.test(t)) e.textContent = t.replace(/total value of open positions/ig, "Unrealized P&L");
      else if (/\$11,\d{3}(?:\.\d+)?/.test(t)) e.textContent = t.replace(/\$11,\d{3}(?:\.\d+)?/g, signedUsd(n, 2));
    }
  }
  setInterval(function () { paintKpi(); paintBreakdown(); paintExpanded(); }, 500);
  var kpiObs = null;
  function watchKpi() {
    var box = document.querySelector('.td-stats.top [data-kpi="btc"]');
    if (!box || box.__lbUpnlWatch) return;
    box.__lbUpnlWatch = true;
    kpiObs = new MutationObserver(function () { paintKpi(); });
    kpiObs.observe(box, { childList: true, characterData: true, subtree: true });
  }
  setInterval(watchKpi, 500);

  function start() {
    var tries = 0;
    (function wait() {
      if (place()) { render(); loadTf("24H"); loadOpen(); setInterval(loadOpen, 30000); setInterval(refreshLive, 20000); setInterval(realtimeTick, 1500); setInterval(function () { loadTf(state.tf); }, 60000); setInterval(place, 2000); setInterval(fixNumbers, 250); setInterval(relayoutFloor, 500); setInterval(placeRadar, 1000); return; }
      if (++tries < 60) setTimeout(wait, 250);
    })();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
