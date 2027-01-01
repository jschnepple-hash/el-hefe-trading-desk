/* Bullpen additions (Breakout Strategy Pod, Dec 26 2026). PAPER ONLY. Additive only:
   1) Full 71-strategy breakdown panel inside the Strategy Lab box (profitable / losing / untraded), live from the desk feed.
   2) Original 4-sleeve leverage comparison rerun at $25,000, shown beside the aggressive $25,000 simulation.
   3) Active Paper Equity tile split into its Spot and Futures destinations.
   Does not modify bullpen-fresh.js or any other existing script. */
(function () {
  var FEED = 'https://api.github.com/gists/4f9dc9ac03d3859eef9281fc57c7abb7';
  var LEV_JSON = './assets/leverage-original-25k.json';
  var feed = null, lab = null, orig = null;
  var stratFilter = 'ALL';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function num(x) { if (x == null) return null; var s = String(x).replace(/\u2212/g, '-'); var neg = /-/.test(s); var m = s.replace(/[^0-9.]/g, ''); if (!m) return null; var n = Number(m); return neg ? -n : n; }
  function money(n) { if (n == null || isNaN(n)) return '\u2014'; return '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function signed(n) { if (n == null || isNaN(n)) return '\u2014'; n = Number(n); return (n > 0 ? '+' : n < 0 ? '-' : '') + money(n); }
  function col(n) { return Number(n) > 0 ? '#39ff88' : Number(n) < 0 ? '#ff5c8a' : '#e8ecff'; }
  function setHTML(el, html) { if (el && el.getAttribute('data-bsp-html') !== html) { el.innerHTML = html; el.setAttribute('data-bsp-html', html); } }

  function classify(r) {
    var t = Number(r.trades) || 0, n = Number(r.net) || 0;
    if (t === 0) return 'UNTRADED';
    return n > 0 ? 'PROFITABLE' : 'LOSING';
  }

  /* ---------- 1) strategies box ---------- */
  function stratPanel() {
    var panel = document.querySelector('.td-lab-panel');
    if (!panel || !lab || !lab.rows) return;
    var box = document.getElementById('bsp-strat-breakdown');
    if (!box) {
      box = document.createElement('div');
      box.id = 'bsp-strat-breakdown';
      box.setAttribute('data-bsp', 'strategy-breakdown');
      box.style.cssText = 'margin:12px 0 4px;padding:10px 12px;border:1px solid rgba(0,255,65,0.45);border-radius:9px;background:#050d07;color:#eafff1;font-family:inherit;';
      box.addEventListener('click', function (ev) {
        var b = ev.target.closest && ev.target.closest('button[data-bsp-filter]');
        if (!b) return;
        stratFilter = b.getAttribute('data-bsp-filter');
        renderStrat(box);
      });
      var anchor = panel.querySelector('[data-drop="lab-list"]') || panel.querySelector('.td-drop');
      if (anchor && anchor.parentElement === panel) panel.insertBefore(box, anchor);
      else panel.appendChild(box);
    }
    renderStrat(box);
  }

  function renderStrat(box) {
    var rows = (lab.rows || []).slice();
    var groups = { PROFITABLE: [], LOSING: [], UNTRADED: [] };
    rows.forEach(function (r) { groups[classify(r)].push(r); });
    Object.keys(groups).forEach(function (g) { groups[g].sort(function (a, b) { return (Number(b.net) || 0) - (Number(a.net) || 0); }); });
    var sum = function (a) { return a.reduce(function (s, r) { return s + (Number(r.net) || 0); }, 0); };
    var total = rows.length;
    var btn = function (key, label, color) {
      var on = stratFilter === key;
      return '<button type="button" data-bsp-filter="' + key + '" aria-pressed="' + on + '" style="cursor:pointer;border-radius:999px;padding:4px 10px;font:700 12px/1.2 inherit;border:1px solid ' + color + ';background:' + (on ? color : 'transparent') + ';color:' + (on ? '#04120a' : color) + '">' + label + '</button>';
    };
    var html = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
      '<div style="font-weight:800;font-size:14px;color:#ffe08a;letter-spacing:.04em">FULL BREAKDOWN · ' + total + ' STRATEGIES (LIVE PAPER)</div>' +
      '<div style="font-size:11px;color:#8b95c9">Paper tick #' + esc(lab.tick) + ' · updated ' + esc(lab.updated) + ' · refreshes from desk feed</div></div>';
    html += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:8px">' +
      card('Profitable', groups.PROFITABLE.length, signed(sum(groups.PROFITABLE)) + ' combined net', '#39ff88') +
      card('Losing', groups.LOSING.length, signed(sum(groups.LOSING)) + ' combined net', '#ff5c8a') +
      card('Untraded (no closed trades)', groups.UNTRADED.length, 'no closed paper trades yet', '#c9d0f0') +
      '</div>';
    html += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 6px">' +
      btn('ALL', 'ALL (' + total + ')', '#ffe08a') +
      btn('PROFITABLE', 'PROFITABLE (' + groups.PROFITABLE.length + ')', '#39ff88') +
      btn('LOSING', 'LOSING (' + groups.LOSING.length + ')', '#ff5c8a') +
      btn('UNTRADED', 'UNTRADED (' + groups.UNTRADED.length + ')', '#c9d0f0') + '</div>';
    var order = stratFilter === 'ALL' ? ['PROFITABLE', 'LOSING', 'UNTRADED'] : [stratFilter];
    var names = { PROFITABLE: 'Profitable', LOSING: 'Losing', UNTRADED: 'Untraded · no closed trades' };
    var colors = { PROFITABLE: '#39ff88', LOSING: '#ff5c8a', UNTRADED: '#c9d0f0' };
    var cols = 'display:grid;grid-template-columns:78px 44px minmax(160px,2.2fr) 78px 52px 56px 76px 62px 40px 130px;gap:4px;align-items:center';
    html += '<div style="max-height:520px;overflow:auto;border:1px solid rgba(255,255,255,.08);border-radius:6px;font-size:12px">' +
      '<div style="' + cols + ';color:#8b95c9;padding:4px 6px;position:sticky;top:0;background:#050d07">' +
      ['Group', 'ID', 'Strategy', 'Pair', 'Trades', 'Win %', 'Net P&L', 'Max DD', 'Open', 'Status'].map(function (h) { return '<span>' + h + '</span>'; }).join('') + '</div>';
    order.forEach(function (g) {
      groups[g].forEach(function (r) {
        html += '<div class="bsp-srow" data-bsp-group="' + g + '" style="' + cols + ';border-top:1px solid rgba(255,255,255,.06);padding:3px 6px">' +
          '<span style="color:' + colors[g] + ';font-weight:700">' + g + '</span>' +
          '<span style="color:#7fdcff;font-weight:700">' + esc(r.id) + '</span>' +
          '<span>' + esc(r.name) + '</span>' +
          '<span>' + esc(r.pair) + '</span>' +
          '<span style="text-align:right">' + esc(r.trades) + '</span>' +
          '<span style="text-align:right">' + (r.win == null ? '\u2014' : Number(r.win).toFixed(1) + '%') + '</span>' +
          '<span style="text-align:right;font-weight:700;color:' + col(r.net) + '">' + signed(r.net) + '</span>' +
          '<span style="text-align:right">' + (r.dd == null ? '\u2014' : Number(r.dd).toFixed(2) + '%') + '</span>' +
          '<span>' + (r.open ? 'yes' : '') + '</span>' +
          '<span>' + esc(String(r.status || '').replace(/_/g, ' ')) + '</span></div>';
      });
    });
    html += '</div>';
    html += '<div style="font-size:10.5px;color:#8b95c9;margin-top:6px">Profitable = closed paper trades with net P&L above $0 after fees · Losing = closed paper trades with net P&L at or below $0 · Untraded = no closed paper trades. ' +
      groups.PROFITABLE.length + ' + ' + groups.LOSING.length + ' + ' + groups.UNTRADED.length + ' = ' + (groups.PROFITABLE.length + groups.LOSING.length + groups.UNTRADED.length) + '. Paper mode only.</div>';
    setHTML(box, html);
  }
  function card(label, n, sub, color) {
    return '<div style="border:1px solid ' + color + '55;border-radius:7px;padding:6px 8px"><div style="font-size:11px;color:' + color + ';font-weight:700">' + label + '</div><div style="font-size:22px;font-weight:800;color:' + color + '">' + n + '</div><div style="font-size:10.5px;color:#c9d0f0">' + sub + '</div></div>';
  }

  /* ---------- 2) original leverage comparison ---------- */
  function levTable(view, title, note) {
    var cols = 'display:grid;grid-template-columns:80px repeat(8, minmax(70px, 1fr));gap:4px;text-align:right';
    var h = '<div style="font-weight:800;color:#ffe08a;font-size:13px;margin:8px 0 4px">' + title + '</div>' +
      '<div style="font-size:11px;color:#c9d0f0;margin-bottom:4px">' + note + '</div>' +
      '<div style="overflow:auto;font-size:12px"><div style="' + cols + ';color:#8b95c9;padding:3px 6px"><span style="text-align:left">Tier</span><span>Start</span><span>Net P&L</span><span>Return</span><span>End equity</span><span>Max DD</span><span>Max DD $</span><span>Fees</span><span>Trades</span></div>';
    view.tiers.forEach(function (t) {
      h += '<div class="bsp-lrow" style="' + cols + ';border-top:1px solid rgba(255,255,255,.06);padding:3px 6px">' +
        '<span style="text-align:left;font-weight:700">' + (t.tier === 'baseline' ? 'Baseline' : t.tier) + '</span>' +
        '<span>' + money(t.start) + '</span>' +
        '<span style="font-weight:700;color:' + col(t.net) + '">' + signed(t.net) + '</span>' +
        '<span style="color:' + col(t.ret) + '">' + (t.ret > 0 ? '+' : '') + Number(t.ret).toFixed(2) + '%</span>' +
        '<span>' + money(t.end) + '</span>' +
        '<span style="color:' + (t.dd > 10 ? '#ff5c8a' : '#39ff88') + '">' + Number(t.dd).toFixed(2) + '%</span>' +
        '<span>' + money(t.dd_usd) + '</span>' +
        '<span>' + money(t.fees) + '</span>' +
        '<span>' + t.trades + '</span></div>';
    });
    return h + '</div>';
  }

  function levPanel() {
    if (!orig) return;
    var sec = document.querySelector('[data-drop="lev"]');
    if (!sec) return;
    var box = document.getElementById('bsp-orig-lev');
    if (!box) {
      box = document.createElement('div');
      box.id = 'bsp-orig-lev';
      box.setAttribute('data-bsp', 'original-leverage-25k');
      box.style.cssText = 'margin:12px 0;padding:10px 12px;border:1px solid rgba(255,224,138,0.55);border-radius:9px;background:#0b0d07;color:#eafff1;';
      sec.insertAdjacentElement('afterend', box);
    } else if (box.previousElementSibling !== sec) {
      sec.insertAdjacentElement('afterend', box);
    }
    var a = orig.views.equal_6250, b = orig.views.jason_coin_split;
    var html = '<div style="font-weight:800;font-size:14px;color:#ffe08a;letter-spacing:.04em">ORIGINAL LEVERAGE COMPARISON · RERUN AT $25,000</div>' +
      '<div style="font-size:11px;color:#c9d0f0">Same 4-sleeve benchmark as the earlier $4,000 comparison (S50, S44, S33, S31), rerun ' + esc(orig.generated_at_pt) + ' on $25,000 paper capital. Backtest on past prices · paper only. This is separate from the aggressive $25,000 futures simulation shown above/elsewhere on this page.</div>';
    html += levTable(a, 'A · Original 4 sleeves, $6,250 each = $25,000', 'Equal sleeves: S50 $6,250 · S44 $6,250 · S33 $6,250 · S31 $6,250. 3x fails the liquidation-buffer test on all four sleeves, though no trade reached liquidation.');
    if (b) html += levTable(b, 'B · Same benchmark weighted by the coin split', 'BTC sleeves S44 + S31 share $9,375 · SOL sleeves S50 + S33 share $9,375 · $6,250 other-coins bucket held as cash (benchmark has no ETH/ADA/AVAX sleeve).');
    setHTML(box, html);

    // Label the aggressive simulation in the leverage KPI tile so the two are clearly distinguished.
    document.querySelectorAll('.td-stats.top .lev-cmp').forEach(function (lc) {
      if (lc.querySelector('.bsp-lev-tag')) return;
      var tag = document.createElement('div');
      tag.className = 'bsp-lev-tag';
      tag.style.cssText = 'font-size:9px;line-height:11px;color:#ffe08a;font-weight:700;margin-bottom:2px';
      tag.textContent = 'AGGRESSIVE $25,000 SIMULATION';
      lc.insertBefore(tag, lc.firstChild);
    });
  }

  /* ---------- 3) active paper equity split ---------- */
  function acctBalances() {
    var h = document.querySelector('[data-drop="hefe"]');
    var out = {};
    if (h) {
      var svg = h.querySelector('svg[aria-label="Account balance allocation bars"]');
      if (svg) {
        var texts = [...svg.querySelectorAll('text')];
        for (var i = 0; i < texts.length; i++) {
          var nm = texts[i].textContent.trim();
          if (['26-bot book', 'Spot desk', 'Futures desk', 'Market Intel'].indexOf(nm) >= 0 && texts[i + 1]) {
            var v = num(texts[i + 1].textContent);
            if (v != null) out[nm] = v;
          }
        }
      }
    }
    var eq = feed && feed.equity;
    if (eq) {
      if (out['26-bot book'] == null) out['26-bot book'] = Number(eq.all26_book_equity);
      if (out['Spot desk'] == null) out['Spot desk'] = Number(eq.spot_equity);
      if (out['Futures desk'] == null) out['Futures desk'] = Number(eq.futures_equity);
      if (out['Market Intel'] == null) out['Market Intel'] = Number(eq.market_intel_equity);
    }
    return out;
  }
  function equitySplit() {
    if (!feed || !feed.bots) return null;
    var sp = 0, fp = 0, ns = 0, nf = 0;
    feed.bots.forEach(function (b) {
      var e = Number(b.equity) || 0;
      if (/spot/i.test(b.venue || '')) { sp += e; ns++; } else { fp += e; nf++; }
    });
    var a = acctBalances();
    var book = a['26-bot book'], pods = sp + fp;
    if (book != null && pods > 0 && Math.abs(book - pods) > 0.005) { var k = book / pods; sp *= k; fp *= k; }
    var spot = sp + (a['Spot desk'] || 0) + (a['Market Intel'] || 0);
    var fut = fp + (a['Futures desk'] || 0);
    return { spot: spot, fut: fut, spotPods: sp, futPods: fp, ns: ns, nf: nf, acct: a };
  }
  function equityPanel() {
    var s = equitySplit();
    if (!s) return;
    document.querySelectorAll('[data-kpi="equity"]').forEach(function (cardEl) {
      var v = cardEl.querySelector('.v');
      var total = v ? num(v.textContent) : null;
      var spot = s.spot, fut = s.fut;
      // Futures-only (2026-12-31): split from the feed's own desk equities so it adds up to combined paper equity.
      var eqf = feed && feed.equity;
      if (eqf && eqf.combined_paper_equity != null && Number.isFinite(Number(eqf.combined_paper_equity))) total = Number(eqf.combined_paper_equity);
      else if (total == null || !Number.isFinite(total)) total = spot + fut;
      if (Math.abs(total - (spot + fut)) > 0.05 && (spot + fut) > 0) { fut = total - spot; }
      spot = Math.round(spot * 100) / 100;
      fut = Math.round((total - spot) * 100) / 100;
      var el = cardEl.querySelector('.bsp-eq-native');
      cardEl.querySelectorAll('.bsp-eq-split').forEach(function (old) {
        if (!el) el = old;
        else old.remove();
      });
      if (!el) {
        el = document.createElement('div');
        el.className = 'bsp-eq-split';
        el.style.cssText = 'margin-top:4px;border-top:1px solid rgba(255,255,255,.12);padding-top:3px;font-size:12px;line-height:15px;text-align:left';
        cardEl.appendChild(el);
      }
      cardEl.style.height = 'auto';
      cardEl.style.overflow = 'visible';
      var pctS = total ? (spot / total * 100).toFixed(1) : '0.0';
      var pctF = total ? (fut / total * 100).toFixed(1) : '0.0';
      var fo = !!(feed && feed.futures_only);
      var spotLbl = fo ? 'Spot side (futures only · locked profit kept here) ' : 'Spot side ';
      var futLbl = fo ? 'Futures side (futures only) ' : 'Futures side ';
      var html = '<div style="color:#7fdcff"><b>' + spotLbl + money(spot) + '</b> · ' + pctS + '%</div>' +
        '<div style="color:#c9b6ff"><b>' + futLbl + money(fut) + '</b> · ' + pctF + '%</div>';
      if (el.innerHTML !== html) el.innerHTML = html;
      el.setAttribute('data-spot', spot.toFixed(2));
      el.setAttribute('data-fut', fut.toFixed(2));
      el.setAttribute('data-total', total.toFixed(2));
    });
  }

  function apply() {
    try { stratPanel(); } catch (e) {}
    try { levPanel(); } catch (e) {}
    try { equityPanel(); } catch (e) {}
  }
  function pull() {
    fetch(FEED + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (g) {
      var f = g && g.files && g.files['live-desk-state.json'];
      if (!f || !f.content) return;
      feed = JSON.parse(f.content);
      lab = feed && feed.bullpen && feed.bullpen.lab;
      apply();
    }).catch(function () {});
    fetch(LEV_JSON + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j) { orig = j; apply(); } }).catch(function () {});
  }
  function start() {
    pull();
    setInterval(pull, 60000);
    setInterval(apply, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
