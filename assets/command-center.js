/* El Hefé command center. Does not read, write, restyle, or move Box #5. */
(function () {
  "use strict";
  if (window.__ccLoaded) return;
  window.__ccLoaded = true;

  var FEED = "https://gist.githubusercontent.com/jschnepple-hash/4f9dc9ac03d3859eef9281fc57c7abb7/raw/live-desk-state.json";
  var GIST_ID = "4f9dc9ac03d3859eef9281fc57c7abb7";
  var GBT_JSON = "./assets/grok-bot-trader-desk.json";
  var MAIN_START_FALLBACK = 50000;

  var state = {
    desk: null,
    deskErr: null,
    px: {},
    pxAt: null,
    pnlHist: [],
    pnlHistErr: null,
    gbt: null,
    gbtSource: null,
    gbtErr: null
  };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function num(v) {
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function usd(v, d) {
    if (v == null || !isFinite(v)) return null;
    d = d == null ? 2 : d;
    return (v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function signedUsd(v) {
    if (v == null || !isFinite(v)) return null;
    return (v > 0 ? "+$" : v < 0 ? "-$" : "$") + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function signedPct(v) {
    if (v == null || !isFinite(v)) return null;
    return (v > 0 ? "+" : "") + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%";
  }
  function pnlClass(v) {
    if (v == null || !isFinite(v) || v === 0) return "cc-flat";
    return v > 0 ? "cc-up" : "cc-down";
  }
  function setPnl(node, v, asPct) {
    if (!node) return;
    node.className = (node.className || "").replace(/\bcc-(up|down|flat)\b/g, "").trim() + " " + pnlClass(v);
    node.textContent = v == null ? "Unavailable" : (asPct ? signedPct(v) : signedUsd(v));
    if (v == null) node.className += " cc-unavail";
  }
  function ptFromIso(iso) {
    if (!iso) return null;
    var d = new Date(iso);
    if (isNaN(d.getTime())) return null;
    return d.toLocaleString("en-US", {
      timeZone: "America/Los_Angeles",
      month: "short", day: "numeric", year: "numeric",
      hour: "numeric", minute: "2-digit", second: "2-digit"
    }) + " PT";
  }
  function ptNow() {
    return new Date().toLocaleString("en-US", {
      timeZone: "America/Los_Angeles",
      month: "short", day: "numeric", year: "numeric",
      hour: "numeric", minute: "2-digit", second: "2-digit"
    }) + " PT";
  }
  function timedFetch(url, ms) {
    var ctl = window.AbortController ? new AbortController() : null;
    var to = ctl ? setTimeout(function () { ctl.abort(); }, ms || 10000) : null;
    return fetch(url, { cache: "no-store", signal: ctl ? ctl.signal : undefined }).finally(function () {
      if (to) clearTimeout(to);
    });
  }

  function positionsOf(d) {
    var out = [];
    (d && d.bots || []).forEach(function (bot) {
      [].concat(bot.positions || [], bot.open_positions || []).forEach(function (p) {
        if (p && typeof p === "object") out.push({ bot: bot, p: p });
      });
    });
    return out;
  }
  function posNotional(p) {
    var n = num(p.size_usd || p.notional_usd || p.notional);
    if (n > 0) return n;
    var q = num(p.qty);
    var en = num(p.entry || p.entry_price);
    var mk = num(p.mark || p.mark_price);
    if (q > 0 && (en || mk)) return q * (en || mk);
    return null;
  }
  function posSide(p) {
    return /short/i.test(String(p.side || "")) ? "SHORT" : "LONG";
  }
  function posPair(p) {
    return String(p.pair || p.symbol || "").toUpperCase();
  }
  function posBase(p) {
    return posPair(p).split(/[\/-]/)[0];
  }
  function livePnl(p, livePx) {
    var n = posNotional(p);
    var en = num(p.entry || p.entry_price);
    var mk = livePx > 0 ? livePx : num(p.mark || p.mark_price);
    if (!(n > 0) || !(en > 0) || !(mk > 0)) {
      var feedPnl = num(p.pnl);
      return { pnl: feedPnl, pct: feedPnl != null && n > 0 ? (feedPnl / n) * 100 : null, mark: mk, source: feedPnl != null ? "desk feed" : null };
    }
    var chg = posSide(p) === "SHORT" ? (en - mk) / en : (mk - en) / en;
    return { pnl: n * chg, pct: chg * 100, mark: mk, source: livePx > 0 ? "live spot" : "desk mark" };
  }

  function botSums(d) {
    var realized = 0, unreal = 0, fees = 0, pnl = 0;
    var haveR = false, haveU = false, haveF = false, haveP = false;
    var spot = { pnl: 0, n: 0, have: false };
    var fut = { pnl: 0, n: 0, have: false };
    (d.bots || []).forEach(function (b) {
      var r = num(b.realized_pnl), u = num(b.unrealized_pnl), f = num(b.fees_paid), p = num(b.pnl);
      if (r != null) { realized += r; haveR = true; }
      if (u != null) { unreal += u; haveU = true; }
      if (f != null) { fees += f; haveF = true; }
      if (p != null) { pnl += p; haveP = true; }
      var venue = String(b.venue || "").toLowerCase();
      var bucket = /perp|future/.test(venue) ? fut : spot;
      if (p != null) { bucket.pnl += p; bucket.n += 1; bucket.have = true; }
    });
    return {
      realized: haveR ? realized : null,
      unreal: haveU ? unreal : null,
      fees: haveF ? fees : null,
      botPnl: haveP ? pnl : null,
      spot: spot,
      fut: fut
    };
  }

  function startingCapital(d) {
    var eq = d && d.equity ? num(d.equity.combined_paper_equity) : null;
    var pnl = d && d.equity ? num(d.equity.combined_pnl) : null;
    if (eq != null && pnl != null) {
      var start = Math.round((eq - pnl) * 100) / 100;
      if (Math.abs(start - MAIN_START_FALLBACK) < 0.05) return MAIN_START_FALLBACK;
      return start;
    }
    return MAIN_START_FALLBACK;
  }

  async function loadDesk() {
    var r = await timedFetch(FEED + "?t=" + Date.now(), 12000);
    if (!r.ok) throw new Error("desk feed " + r.status);
    var d = await r.json();
    if (!d || !d.equity) throw new Error("bad desk feed");
    state.desk = d;
    state.deskErr = null;
    return d;
  }

  async function loadLivePrices(d) {
    var bases = {};
    positionsOf(d).forEach(function (x) {
      var b = posBase(x.p);
      if (b) bases[b] = 1;
    });
    var list = Object.keys(bases);
    if (!list.length) return;
    var px = {};
    try {
      var kr = await timedFetch("https://api.kraken.com/0/public/Ticker?pair=" + list.map(function (sy) {
        return (sy === "BTC" ? "XBT" : sy) + "USD";
      }).join(","), 5000);
      if (kr.ok) {
        var kj = await kr.json();
        var res = (kj && kj.result) || {};
        list.forEach(function (sy) {
          var base = sy === "BTC" ? "XBT" : sy === "DOGE" ? "XDG" : sy;
          for (var k in res) {
            var kk = k.replace(/^X/, "").replace(/^X/, "");
            if (k === sy + "USD" || k === base + "USD" || kk === base + "USD" || k === "X" + base + "ZUSD" || k === base + "ZUSD") {
              var v = Number(res[k].c && res[k].c[0]);
              if (v > 0) px[sy] = v;
              break;
            }
          }
        });
      }
    } catch (e) {}
    await Promise.all(list.filter(function (sy) { return !(px[sy] > 0); }).map(async function (sy) {
      try {
        var rr = await timedFetch("https://api.coinbase.com/v2/prices/" + sy + "-USD/spot", 5000);
        if (rr.ok) {
          var j = await rr.json();
          var v = Number(j.data.amount);
          if (v > 0) px[sy] = v;
        }
      } catch (e) {}
    }));
    Object.keys(px).forEach(function (k) { state.px[k] = px[k]; });
    state.pxAt = new Date();
  }

  async function loadPnlHistory() {
    var pts = [];
    try {
      var cached = JSON.parse(localStorage.getItem("cc-pnl-hist-v1") || "[]");
      if (Array.isArray(cached)) pts = cached;
    } catch (e) {}
    var lastT = pts.length ? pts[pts.length - 1].t : 0;
    var revs = [];
    try {
      for (var page = 1; page <= 3; page++) {
        var r = await timedFetch("https://api.github.com/gists/" + GIST_ID + "/commits?per_page=100&page=" + page, 10000);
        if (!r.ok) break;
        var arr = await r.json();
        if (!arr.length) break;
        var stop = false;
        for (var i = 0; i < arr.length; i++) {
          var ct = Math.floor(new Date(arr[i].committed_at).getTime() / 1000);
          if (lastT && ct <= lastT - 30) { stop = true; break; }
          revs.push(arr[i].version);
        }
        if (stop || arr.length < 100) break;
      }
    } catch (e) {
      state.pnlHistErr = "Profit history revisions unavailable";
    }
    var seen = {};
    pts.forEach(function (p) { seen[p.t] = 1; });
    for (var k = 0; k < revs.length; k += 8) {
      await Promise.all(revs.slice(k, k + 8).map(async function (v) {
        try {
          var rr = await timedFetch("https://gist.githubusercontent.com/jschnepple-hash/" + GIST_ID + "/raw/" + v + "/live-desk-state.json", 10000);
          if (!rr.ok) return;
          var d = await rr.json();
          var pnl = d && d.equity ? num(d.equity.combined_pnl) : null;
          var t = d && d.updated_at_iso ? Math.floor(new Date(d.updated_at_iso).getTime() / 1000) : null;
          if (pnl == null || !t || seen[t]) return;
          seen[t] = 1;
          pts.push({ t: t, v: pnl });
        } catch (e) {}
      }));
    }
    pts.sort(function (a, b) { return a.t - b.t; });
    if (pts.length > 800) pts = pts.slice(-800);
    state.pnlHist = pts;
    try { localStorage.setItem("cc-pnl-hist-v1", JSON.stringify(pts)); } catch (e) {}
    if (!pts.length) state.pnlHistErr = state.pnlHistErr || "No recorded combined_pnl snapshots yet";
    else state.pnlHistErr = null;
  }

  async function loadGbt(desk) {
    if (desk && desk.grok_bot_trader && typeof desk.grok_bot_trader === "object") {
      state.gbt = desk.grok_bot_trader;
      state.gbtSource = "live feed key grok_bot_trader";
      state.gbtErr = null;
      return;
    }
    try {
      var r = await timedFetch(GBT_JSON + "?t=" + Date.now(), 8000);
      if (!r.ok) throw new Error("gbt json " + r.status);
      state.gbt = await r.json();
      state.gbtSource = "assets/grok-bot-trader-desk.json";
      state.gbtErr = null;
    } catch (e) {
      state.gbtErr = String(e && e.message || e);
    }
  }

  function drawChart(svg, pts) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    if (!pts || pts.length < 2) return false;
    var w = 640, h = 180, pad = 16;
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    var min = pts[0].v, max = pts[0].v;
    pts.forEach(function (p) { if (p.v < min) min = p.v; if (p.v > max) max = p.v; });
    if (min === max) { min -= 1; max += 1; }
    var t0 = pts[0].t, t1 = pts[pts.length - 1].t;
    if (t1 === t0) t1 = t0 + 1;
    function x(t) { return pad + (t - t0) / (t1 - t0) * (w - pad * 2); }
    function y(v) { return pad + (max - v) / (max - min) * (h - pad * 2); }
    var zeroY = y(0);
    if (zeroY >= pad && zeroY <= h - pad) {
      var z = document.createElementNS("http://www.w3.org/2000/svg", "line");
      z.setAttribute("x1", pad); z.setAttribute("x2", w - pad);
      z.setAttribute("y1", zeroY); z.setAttribute("y2", zeroY);
      z.setAttribute("stroke", "rgba(255,255,255,0.25)");
      svg.appendChild(z);
    }
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + x(p.t).toFixed(1) + " " + y(p.v).toFixed(1); }).join(" ");
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", pts[pts.length - 1].v >= 0 ? "#00ff66" : "#ff3b5c");
    path.setAttribute("stroke-width", "2.5");
    svg.appendChild(path);
    return true;
  }

  function fillTile(id, value, sub, pnl) {
    var tile = $(id);
    if (!tile) return;
    var v = tile.querySelector(".v");
    var s = tile.querySelector(".s");
    if (v) {
      v.textContent = value == null ? "Unavailable" : value;
      v.className = "v" + (pnl == null ? (value == null ? " cc-unavail" : "") : " " + pnlClass(pnl));
    }
    if (s && sub != null) s.textContent = sub;
  }

  function renderProfit() {
    var d = state.desk;
    var when = $("cc-profit-when");
    if (!d) {
      if (when) when.textContent = state.deskErr ? ("Desk feed unavailable: " + state.deskErr) : "Loading live desk feed…";
      return;
    }
    var eq = num(d.equity.combined_paper_equity);
    var pnl = num(d.equity.combined_pnl);
    var start = startingCapital(d);
    var pct = pnl != null && start ? (pnl / start) * 100 : null;
    var sums = botSums(d);
    setPnl($("cc-profit-total"), pnl, false);
    setPnl($("cc-profit-pct"), pct, true);
    fillTile("cc-tile-equity", usd(eq), "Combined paper equity · $50,000 desk only", null);
    fillTile("cc-tile-realized", sums.realized == null ? null : signedUsd(sums.realized), "Sum of bot realized_pnl on the live feed", sums.realized);
    fillTile("cc-tile-unreal", sums.unreal == null ? null : signedUsd(sums.unreal), "Sum of bot unrealized_pnl on the live feed", sums.unreal);
    fillTile("cc-tile-fees", sums.fees == null ? null : usd(sums.fees), "Sum of bot fees_paid on the live feed", null);
    fillTile("cc-tile-spot", sums.spot.have ? signedUsd(sums.spot.pnl) : null, sums.spot.have ? (sums.spot.n + " spot-venue bots · feed spot equity " + (usd(num(d.equity.spot_equity)) || "unavailable")) : "Spot P&L breakdown unavailable", sums.spot.have ? sums.spot.pnl : null);
    fillTile("cc-tile-fut", sums.fut.have ? signedUsd(sums.fut.pnl) : null, sums.fut.have ? (sums.fut.n + " futures/perp bots · feed futures equity " + (usd(num(d.equity.futures_equity)) || "unavailable")) : "Futures P&L breakdown unavailable", sums.fut.have ? sums.fut.pnl : null);

    var note = $("cc-profit-recon");
    if (note) {
      var bits = [];
      bits.push("Headline net P&L is equity.combined_pnl from the live desk feed.");
      if (sums.botPnl != null && pnl != null && Math.abs(sums.botPnl - pnl) > 0.05) {
        bits.push("Sum of 26 bot P&L is " + signedUsd(sums.botPnl) + ", which is not the same as combined desk P&L " + signedUsd(pnl) + ".");
      }
      if (sums.realized != null && sums.unreal != null && sums.botPnl != null && Math.abs((sums.realized + sums.unreal) - sums.botPnl) > 0.05) {
        bits.push("Bot realized + unrealized (" + signedUsd(sums.realized + sums.unreal) + ") does not equal summed bot P&L; both figures are shown as recorded.");
      }
      note.textContent = bits.join(" ");
    }
    if (when) {
      when.textContent = "LIVE · $50,000 paper desk · feed " + (ptFromIso(d.updated_at_iso) || d.updated_at_pt || "time unavailable") +
        " · tick #" + (d.desk_tick || "—") + " · page " + ptNow() + " · start capital " + (usd(start) || "unavailable");
    }

    var botHost = $("cc-bot-pnl");
    if (botHost) {
      botHost.innerHTML = "";
      (d.bots || []).slice().sort(function (a, b) { return (num(a.pnl) || 0) - (num(b.pnl) || 0); }).forEach(function (b) {
        var row = el("div", "cc-row");
        var top = el("div", "cc-row-top");
        top.appendChild(el("div", "cc-row-name", b.name || b.id || "Bot"));
        var pv = el("div", "cc-row-pnl " + pnlClass(num(b.pnl)), num(b.pnl) == null ? "Unavailable" : signedUsd(num(b.pnl)));
        top.appendChild(pv);
        row.appendChild(top);
        var meta = [];
        meta.push((b.status || "status unavailable").toUpperCase());
        meta.push(b.venue || "venue unavailable");
        meta.push("realized " + (num(b.realized_pnl) == null ? "unavailable" : signedUsd(num(b.realized_pnl))));
        meta.push("unrealized " + (num(b.unrealized_pnl) == null ? "unavailable" : signedUsd(num(b.unrealized_pnl))));
        meta.push("fees " + (num(b.fees_paid) == null ? "unavailable" : usd(num(b.fees_paid))));
        row.appendChild(el("div", "cc-meta", meta.join(" · ")));
        botHost.appendChild(row);
      });
    }

    var svg = $("cc-pnl-svg");
    var msg = $("cc-pnl-msg");
    var pts = state.pnlHist.slice();
    if (pnl != null && d.updated_at_iso) {
      var t = Math.floor(new Date(d.updated_at_iso).getTime() / 1000);
      if (!pts.length || pts[pts.length - 1].t !== t) pts.push({ t: t, v: pnl });
      else pts[pts.length - 1].v = pnl;
    }
    if (svg && drawChart(svg, pts)) {
      if (msg) msg.style.display = "none";
      var cap = $("cc-pnl-chart-cap");
      if (cap) cap.textContent = "Profit history · recorded combined_pnl from desk live-feed snapshots · " + pts.length + " points · " +
        (ptFromIso(new Date(pts[0].t * 1000).toISOString()) || "") + " → " + (ptFromIso(new Date(pts[pts.length - 1].t * 1000).toISOString()) || "");
    } else if (msg) {
      msg.style.display = "flex";
      msg.textContent = state.pnlHistErr || "Profit history unavailable from recorded desk snapshots.";
    }
  }

  function renderPositions() {
    var d = state.desk;
    var host = $("cc-pos-list");
    var tot = $("cc-pos-total");
    var when = $("cc-pos-when");
    if (!host) return;
    host.innerHTML = "";
    if (!d) {
      host.appendChild(el("div", "cc-note", state.deskErr ? "Open positions unavailable." : "Loading open positions…"));
      return;
    }
    var list = positionsOf(d);
    var total = 0, have = false;
    list.forEach(function (x) {
      var live = state.px[posBase(x.p)];
      var m = livePnl(x.p, live);
      if (m.pnl != null) { total += m.pnl; have = true; }
      var card = el("div", "cc-pos");
      var top = el("div", "cc-row-top");
      top.appendChild(el("div", "cc-row-name", posSide(x.p) + " " + posPair(x.p)));
      top.appendChild(el("div", "cc-meta", x.bot.name || x.bot.id || ""));
      card.appendChild(top);
      var pnlLine = el("div", "cc-pos-pnl " + pnlClass(m.pnl), m.pnl == null ? "P&L unavailable" : signedUsd(m.pnl));
      card.appendChild(pnlLine);
      card.appendChild(el("div", "cc-pos-pct " + pnlClass(m.pct), m.pct == null ? "Percent unavailable" : signedPct(m.pct)));
      var entry = num(x.p.entry || x.p.entry_price);
      var mark = m.mark;
      var n = posNotional(x.p);
      var meta = [];
      meta.push("Entry " + (entry == null ? "unavailable" : usd(entry, entry >= 1 ? 2 : 6)));
      meta.push("Current " + (mark == null ? "unavailable" : usd(mark, mark >= 1 ? 2 : 6)) + (m.source ? " · " + m.source : ""));
      meta.push("Size " + (n == null ? "unavailable" : usd(n)));
      if (num(x.p.stop) != null) meta.push("Stop " + usd(num(x.p.stop), num(x.p.stop) >= 1 ? 2 : 6));
      if (num(x.p.tp) != null) meta.push("TP " + usd(num(x.p.tp), num(x.p.tp) >= 1 ? 2 : 6));
      card.appendChild(el("div", "cc-meta", meta.join(" · ")));
      host.appendChild(card);
    });
    if (!list.length) host.appendChild(el("div", "cc-note", "No open positions on the live desk feed."));
    if (tot) {
      setPnl(tot, have ? total : (list.length ? null : 0), false);
    }
    var totPct = $("cc-pos-total-pct");
    if (totPct) {
      var notional = 0;
      list.forEach(function (x) { var n = posNotional(x.p); if (n) notional += n; });
      setPnl(totPct, have && notional > 0 ? (total / notional) * 100 : (list.length ? null : 0), true);
    }
    if (when) {
      when.textContent = list.length + " open · live marks " + (state.pxAt ? ptFromIso(state.pxAt.toISOString()) : "pending") +
        " · desk feed " + (ptFromIso(d.updated_at_iso) || d.updated_at_pt || "");
    }
  }

  function renderCenter() {
    var d = state.desk;
    if (!d) return;
    var green = 0, red = 0, halted = [];
    (d.bots || []).forEach(function (b) {
      if (b.status === "green") green++; else red++;
      if (/HALTED/i.test(String(b.doing || ""))) halted.push(b.name || b.id);
    });
    fillTile("cc-st-mode", d.mode || "Unavailable", "Paper trading desk", null);
    fillTile("cc-st-bots", (d.active_bots != null && d.total_bots != null) ? (d.active_bots + "/" + d.total_bots) : null, green + " green · " + red + " red", null);
    fillTile("cc-st-risk", d.risk && d.risk.status ? d.risk.status : null, d.risk ? ("audit " + (d.risk.audit_status || "unavailable") + " · breaker " + (d.risk.circuit_breaker_triggered ? "TRIPPED" : "ok")) : "Risk unavailable", null);
    fillTile("cc-st-feed", ptFromIso(d.updated_at_iso) || d.updated_at_pt || null, "Desk tick #" + (d.desk_tick || "—"), null);

    var health = $("cc-agent-health");
    if (health) {
      health.innerHTML = "";
      (d.bots || []).forEach(function (b) {
        var row = el("div", "cc-row");
        var top = el("div", "cc-row-top");
        top.appendChild(el("div", "cc-row-name", b.name || b.id));
        top.appendChild(el("div", "cc-row-pnl " + (b.status === "green" ? "cc-up" : "cc-down"), (b.status || "unavailable").toUpperCase()));
        row.appendChild(top);
        row.appendChild(el("div", "cc-meta", (b.doing || "No current action recorded") + " · " + (b.positions_summary || "flat")));
        health.appendChild(row);
      });
    }

    var sig = $("cc-signals");
    if (sig) {
      sig.innerHTML = "";
      var comms = d.recent_comms || [];
      if (!comms.length) sig.appendChild(el("div", "cc-note", "No recent signals on the live feed."));
      comms.forEach(function (c) {
        var row = el("div", "cc-row");
        row.appendChild(el("div", "cc-row-name", (c.source || c.bot || "Signal") + " · " + (c.type || "update")));
        row.appendChild(el("div", "cc-meta", (c.message || "") + " · " + (ptFromIso(c.time_iso) || c.time_pt || "time unavailable")));
        sig.appendChild(row);
      });
    }

    var risk = $("cc-risk");
    if (risk) {
      risk.innerHTML = "";
      function add(txt, bad) {
        var row = el("div", "cc-row" + (bad ? " cc-bad" : ""));
        row.appendChild(el("div", "cc-meta", txt));
        risk.appendChild(row);
      }
      if (d.risk) {
        add("Desk risk status: " + d.risk.status + " · audit " + d.risk.audit_status, d.risk.status !== "GREEN");
        add("Daily drop " + (d.risk.daily_dd_pct == null ? "unavailable" : d.risk.daily_dd_pct + "%") + " · drop from peak " + (d.risk.peak_dd_pct == null ? "unavailable" : Number(d.risk.peak_dd_pct).toFixed(2) + "%"), !!d.risk.circuit_breaker_triggered);
        add("Circuit breaker: " + (d.risk.circuit_breaker_triggered ? "TRIPPED" : "not triggered"), !!d.risk.circuit_breaker_triggered);
      } else add("Risk block unavailable on the live feed.", true);
      if (d.warnings && d.warnings.length) d.warnings.forEach(function (w) { add(String(w), true); });
      else add("Feed warnings: none recorded.", false);
      if (halted.length) add(halted.length + " bots report HALTED: " + halted.join(", "), true);
      else add("No bot halt text on the live feed.", false);
    }
  }

  function renderGbt() {
    var g = state.gbt;
    var host = $("cc-gbt-body");
    if (!host) return;
    host.innerHTML = "";
    if (!g) {
      host.appendChild(el("div", "cc-note cc-unavail", state.gbtErr ? ("grok-bot-trader data unavailable: " + state.gbtErr) : "Loading grok-bot-trader snapshot…"));
      return;
    }
    var live = g.continuously_live === true && g.data_mode === "live";
    var banner = el("div", "cc-label-banner", live
      ? "LIVE · grok-bot-trader $100,000 paper desk · separate from the $50,000 desk"
      : "SNAPSHOT · not continuously live · " + (g.snapshot_at_pt || ptFromIso(g.snapshot_at_iso) || "timestamp unavailable") +
        " · grok-bot-trader $100,000 paper desk · kept separate from the $50,000 desk");
    host.appendChild(banner);

    var card = el("div", "cc-card");
    card.appendChild(el("div", "cc-kicker", "GROK-BOT-TRADER · $100,000 PAPER DESK"));
    card.appendChild(el("div", "cc-title", "Separate book · do not add to the $50,000 desk"));
    var hero = el("div", "cc-hero " + pnlClass(num(g.pnl_usd)), num(g.pnl_usd) == null ? "P&L unavailable" : signedUsd(num(g.pnl_usd)));
    card.appendChild(hero);
    card.appendChild(el("div", "cc-hero-pct " + pnlClass(num(g.pnl_pct)), num(g.pnl_pct) == null ? "Percent unavailable" : signedPct(num(g.pnl_pct))));
    card.appendChild(el("div", "cc-when", "Equity " + (usd(num(g.equity_usd)) || "unavailable") +
      " · realized " + (signedUsd(num(g.realized_pnl_usd)) || "unavailable") +
      " · unrealized " + (signedUsd(num(g.unrealized_pnl_usd)) || "unavailable") +
      " · fees " + (usd(num(g.fees_usd)) || "unavailable") +
      " · source " + (state.gbtSource || "unavailable") +
      (g.status_updated_at_pt ? " · status updated " + g.status_updated_at_pt : "")));
    host.appendChild(card);

    var proc = g.process || {};
    var pcard = el("div", "cc-card");
    pcard.appendChild(el("div", "cc-kicker", "PROCESS"));
    pcard.appendChild(el("div", "cc-meta",
      "Continuous process: " + (proc.continuous_process || "unavailable") +
      " · restarted " + (proc.restarted_at_pt || "unavailable") +
      " · " + (proc.watchdog || "watchdog unavailable") +
      " · " + (g.paper_only ? "Paper only" : "paper flag unavailable") +
      " · kill switch " + (proc.kill_switch || "unavailable")));
    host.appendChild(pcard);

    var mcard = el("div", "cc-card");
    mcard.appendChild(el("div", "cc-kicker", "MARKETS"));
    var pills = el("div", "cc-pills");
    (g.markets || []).forEach(function (m) { pills.appendChild(el("span", "cc-pill", m)); });
    if (!(g.markets || []).length) pills.appendChild(el("span", "cc-note", "Markets unavailable"));
    mcard.appendChild(pills);
    host.appendChild(mcard);

    var acard = el("div", "cc-card");
    acard.appendChild(el("div", "cc-kicker", "AGENTS · " + ((g.agents && g.agents.total) || "unavailable") + " TOTAL"));
    acard.appendChild(el("div", "cc-meta", "Chief of Staff: " + ((g.agents && g.agents.chief_of_staff) || "unavailable")));
    ((g.agents && g.agents.specialists) || []).forEach(function (s) {
      var row = el("div", "cc-row");
      var top = el("div", "cc-row-top");
      top.appendChild(el("div", "cc-row-name", s.name || "Specialist"));
      top.appendChild(el("div", "cc-row-pnl " + (s.latest_run === "OK" ? "cc-up" : "cc-flat"), "Latest run: " + (s.latest_run || "unavailable")));
      row.appendChild(top);
      acard.appendChild(row);
    });
    host.appendChild(acard);

    var ccard = el("div", "cc-card");
    ccard.appendChild(el("div", "cc-kicker", "GROUP CHATS"));
    (g.group_chats || []).forEach(function (c) {
      var row = el("div", "cc-row");
      row.appendChild(el("div", "cc-row-name", c.name || "Chat"));
      row.appendChild(el("div", "cc-meta", (c.members || []).join(", ") || "members unavailable"));
      ccard.appendChild(row);
    });
    host.appendChild(ccard);

    var scard = el("div", "cc-card");
    scard.appendChild(el("div", "cc-kicker", "SCHEDULED CHECK-INS · TIMES IN PT"));
    (g.scheduled_checkins || []).forEach(function (s) {
      var row = el("div", "cc-row");
      row.appendChild(el("div", "cc-row-name", (s.id ? s.id + ". " : "") + (s.name || "Check-in")));
      row.appendChild(el("div", "cc-meta", (s.enabled ? "Enabled" : "Disabled") + " · " + (s.schedule_pt || s.schedule || "schedule unavailable") +
        (s.schedule && s.schedule_pt && s.schedule !== s.schedule_pt ? " · source " + s.schedule : "")));
      scard.appendChild(row);
    });
    host.appendChild(scard);

    var r = g.research || {};
    var latest = r.main_desk_latest_result || {};
    var settings = r.current_settings || {};
    var wider = r.wider_search || {};
    var rcard = el("div", "cc-card");
    rcard.appendChild(el("div", "cc-kicker", "RESEARCH"));
    rcard.appendChild(el("div", "cc-meta", latest.note || ("Latest main research result: " + (latest.strategies_tested || "unavailable") + " tested, " + (latest.passed || "unavailable") + " passed, " + (latest.candidates || "unavailable") + " candidates.")));
    rcard.appendChild(el("div", "cc-meta", "Current settings: provider " + (settings.provider || "unavailable") +
      ", " + (settings.generations != null ? settings.generations : "unavailable") + " generations" +
      (settings.generations_previous != null ? " (changed from " + settings.generations_previous + ")" : "") +
      ", " + (settings.strategies_per_agent != null ? settings.strategies_per_agent : "unavailable") + " strategies per agent, " +
      (settings.kept_per_symbol != null ? settings.kept_per_symbol : "unavailable") + " kept per symbol, " +
      (settings.bars || "bars unavailable") + " bars."));
    rcard.appendChild(el("div", "cc-meta", wider.summary || "Wider search status unavailable."));
    if (wider.isolated_trials) {
      rcard.appendChild(el("div", "cc-meta", wider.isolated_trials.note ||
        ("Isolated trials: " + wider.isolated_trials.approved_candidate_with_6_generations + " of " + wider.isolated_trials.seeds +
          " seeds produced an approved candidate with 6 generations, versus " + wider.isolated_trials.approved_candidate_with_3_generations +
          " of " + wider.isolated_trials.seeds + " with 3 generations.")));
    }
    rcard.appendChild(el("div", "cc-meta", wider.risk_and_validation_limits_unchanged ? "Risk and validation limits are unchanged." : "Risk/validation limit status unavailable."));
    rcard.appendChild(el("div", "cc-meta", "Next main research hunt: " + (wider.next_main_research_hunt_pt || "unavailable")));
    rcard.appendChild(el("div", "cc-meta", "Latest main research result remains " + (latest.strategies_tested || "unavailable") + " tested, " + (latest.passed || "unavailable") + " passed."));
    host.appendChild(rcard);

    var lim = g.risk_limits || {};
    var lcard = el("div", "cc-card");
    lcard.appendChild(el("div", "cc-kicker", "RISK LIMITS"));
    lcard.appendChild(el("div", "cc-meta",
      "Max gross exposure " + (lim.max_gross_exposure || "unavailable") +
      " · daily loss halt " + (lim.daily_loss_halt_pct != null ? lim.daily_loss_halt_pct + "%" : "unavailable") +
      " · max drawdown " + (lim.max_drawdown_pct != null ? lim.max_drawdown_pct + "%" : "unavailable") +
      " · max data age " + (lim.max_data_age_hours != null ? lim.max_data_age_hours + " hours" : "unavailable") +
      " · portfolio volatility target " + (lim.portfolio_volatility_target_pct != null ? lim.portfolio_volatility_target_pct + "%" : "unavailable") +
      " · max " + (lim.max_per_strategy_pct != null ? lim.max_per_strategy_pct + "%" : "unavailable") + " per strategy" +
      " · max " + (lim.max_per_market_pct != null ? lim.max_per_market_pct + "%" : "unavailable") + " per market" +
      " · " + (lim.shorting || "shorting rule unavailable") +
      " · " + (lim.risk_flags != null ? lim.risk_flags : "unavailable") + " risk flags" +
      (lim.unchanged ? " · limits unchanged" : "")));
    host.appendChild(lcard);

    var ocard = el("div", "cc-card");
    ocard.appendChild(el("div", "cc-kicker", "OPEN POSITIONS AND FILLS · $100,000 DESK"));
    var pos = g.open_positions || [];
    var fills = g.fills || [];
    ocard.appendChild(el("div", "cc-meta", pos.length ? (pos.length + " open positions") : "No positions."));
    ocard.appendChild(el("div", "cc-meta", fills.length ? (fills.length + " fills") : "No fills."));
    host.appendChild(ocard);
  }

  function moveOpenValueChart() {
    var slot = $("cc-opv-slot");
    var graph = document.getElementById("lb-graph");
    if (!slot || !graph) return;
    if (graph.parentElement !== slot) slot.appendChild(graph);
    var pill = graph.querySelector(".lb-pill");
    if (pill && pill.getAttribute("data-cc-label") !== "1") {
      pill.setAttribute("data-cc-label", "1");
      pill.textContent = "Open positions VALUE · not profit";
    }
    var sub = graph.querySelector(".lb-sub");
    if (sub && sub.getAttribute("data-cc-label") !== "1") {
      sub.setAttribute("data-cc-label", "1");
      sub.textContent = "This chart is the marked market value of open positions. It is not profit or loss. Profit is the net P&L section at the top of the page.";
    }
  }

  function renderAll() {
    renderProfit();
    renderPositions();
    renderCenter();
    renderGbt();
    moveOpenValueChart();
  }

  async function refresh() {
    try {
      var d = await loadDesk();
      await loadLivePrices(d);
      await loadGbt(d);
    } catch (e) {
      state.deskErr = String(e && e.message || e);
    }
    renderAll();
  }

  function keepProfitInViewOnLoad() {
    var userMoved = false;
    function mark() { userMoved = true; }
    ["wheel", "touchstart", "keydown", "mousedown"].forEach(function (ev) {
      window.addEventListener(ev, mark, { passive: true, once: true });
    });
    var until = Date.now() + 8000;
    var t = setInterval(function () {
      if (userMoved || Date.now() > until) { clearInterval(t); return; }
      if (window.scrollY > 40) window.scrollTo(0, 0);
    }, 250);
  }

  function start() {
    keepProfitInViewOnLoad();
    renderAll();
    refresh();
    loadPnlHistory().then(renderProfit).catch(function () { renderProfit(); });
    setInterval(refresh, 15000);
    setInterval(function () {
      if (state.desk) loadLivePrices(state.desk).then(renderPositions).catch(function () {});
    }, 3000);
    setInterval(moveOpenValueChart, 500);
    setInterval(function () {
      var when = $("cc-profit-when");
      if (when && state.desk) renderProfit();
    }, 1000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
