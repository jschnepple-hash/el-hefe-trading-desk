/* Bullpen freshness: keeps page sections in sync with the live desk feed (bullpen block).
   Data only. Does not change layout. Paper trading only. */
(function () {
  var FEED = 'https://api.github.com/gists/4f9dc9ac03d3859eef9281fc57c7abb7';
  var data = null;
  var feed = null;

  function money(x, d) {
    if (x === null || x === undefined || x === '' || isNaN(Number(x))) return '\u2014';
    var n = Number(x), a = Math.abs(n);
    var s = a >= 1000 ? a.toLocaleString('en-US', { minimumFractionDigits: d == null ? 2 : d, maximumFractionDigits: d == null ? 2 : d }) : a.toFixed(d == null ? 2 : d);
    return (n < 0 ? '-$' : '$') + s;
  }
  function signed(x) {
    if (x === null || x === undefined || isNaN(Number(x))) return '\u2014';
    var n = Number(x);
    return (n > 0 ? '+' : n < 0 ? '-' : '') + money(Math.abs(n)).replace('-', '');
  }
  function px(x) {
    var n = Number(x);
    if (!isFinite(n)) return typeof x === 'string' ? x : '\u2014';
    if (n >= 10000) return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
    if (n >= 1000) return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (n >= 1) return '$' + n.toFixed(2);
    return '$' + Number(n.toPrecision(4)).toString();
  }
  function setText(el, t) { if (el && t != null && el.textContent !== String(t)) el.textContent = String(t); }
  function leaves(root) {
    return [...(root || document).querySelectorAll('*')].filter(function (e) { return e.children.length === 0; });
  }
  function inHefe(e) { return !!(e.closest && e.closest('[data-drop="hefe"]')); }

  function syncCoins() {
    var c = window.__bullpenCoins;
    if (!c || !data || !data.coins) return;
    var want = data.coins.map(function (x) { return x.sym; }).filter(function (s) { return !!c.meta[s]; });
    if (want.length && want.join(',') !== c.ot.join(',')) {
      c.ot.splice.apply(c.ot, [0, c.ot.length].concat(want));
    }
    data.coins.forEach(function (x) {
      var m = c.meta[x.sym];
      if (!m) return;
      if (x.status && m.status !== x.status) m.status = x.status;
      if (x.agents && m.agents !== x.agents) m.agents = x.agents;
      if (x.name && m.name !== x.name) m.name = x.name;
    });
  }

  function levTier(name) {
    var L = data && data.leverage;
    if (!L) return null;
    return (L.tiers || []).find(function (t) { return t.tier === name; }) || null;
  }

  function syncKpis() {
    var lab = data && data.lab, L = data && data.leverage;
    document.querySelectorAll('.td-stat').forEach(function (b) {
      var k = b.querySelector('.k'), v = b.querySelector('.v'), s = b.querySelector('.s');
      if (!k) return;
      var kt = k.textContent.trim();
      if (b.getAttribute('data-kpi') !== 'promote' && lab && (kt === 'Wave 3 Promote / Profitable' || kt === 'Paper Strategies Ready / Profitable' || kt === 'Paper strategies' || b.querySelector('.paper-break'))) {
        var passed = (lab.passed && lab.passed[0]) || null;
        var pname = passed ? ((passed.id === 'S31' ? 'Bitcoin 15-minute breakout' : (passed.name || passed.id)) + ' (' + passed.id + ')') : 'None yet';
        var pnet = passed ? signed(passed.net) : '';
        var sigp = [lab.total, lab.profitable, lab.losing, lab.no_closed, lab.ready, pname, pnet, lab.updated].join('|');
        if (b.getAttribute('data-paper-sig') !== sigp) {
          b.setAttribute('data-paper-sig', sigp);
          var tap = b.querySelector('.tap');
          b.innerHTML = (tap ? '<span class="tap">' + tap.textContent + '</span>' : '') +
            '<div class="paper-break" style="font-family:inherit;color:#fff">' +
            '<div style="font-weight:700;font-size:11px;line-height:13px;margin-bottom:2px">Paper strategies</div>' +
            '<div style="font-size:10px;line-height:13px">' + lab.total + ' total</div>' +
            '<div style="font-size:10px;line-height:13px;color:#36d399">' + lab.profitable + ' profitable</div>' +
            '<div style="font-size:10px;line-height:13px;color:#ff6b6b">' + (lab.losing == null ? '—' : lab.losing) + ' losing money</div>' +
            '<div style="font-size:10px;line-height:13px;color:#c9d0f0">' + (lab.no_closed == null ? '—' : lab.no_closed) + ' no closed trades</div>' +
            '<div style="font-size:10px;line-height:13px;margin-top:2px">' + lab.ready + ' passed all tests</div>' +
            '<div style="font-size:9.5px;line-height:12px;color:#ffe08a">' + pname + (pnet ? ' ' + pnet : '') + '</div>' +
            '<div style="font-size:9px;line-height:11px;color:#8b95c9">Updated ' + (lab.updated || '') + '</div>' +
            '</div>';
        }
      }
      if (b.getAttribute('data-kpi') !== 'lev' && L && kt === '1x Leverage Benchmark') {
        var t1 = levTier('1x'), t3 = levTier('3x');
        setText(k, '1x Leverage Benchmark (backtest)');
        if (t1 && v) setText(v, signed(t1.net));
        if (t1 && t3 && s) setText(s, t1.dd + '% DD ' + (t1.pass ? 'PASS' : 'FAIL') + ' \u00b7 3x ' + t3.dd + '% DD ' + (t3.pass ? 'PASS' : 'FAIL') + ' \u00b7 rerun ' + L.rerun_day);
      }
    });
  }

  function kvRows(container) {
    return [...container.querySelectorAll('.td-kv')];
  }

  function syncDetails() {
    var lab = data && data.lab, L = data && data.leverage;
    leaves(document).forEach(function (e) {
      var t = e.textContent.trim();
      if (lab && /^Promote candidates \(\d+\)$/.test(t)) {
        setText(e, 'Paper strategies ready to promote (' + lab.ready + ')');
        var box = e.parentElement;
        var rowsWrap = box && box.children[1];
        if (rowsWrap) {
          var lines = lab.ready ? [] : ['None yet \u00b7 a strategy needs ' + lab.min_closed_trades + ' closed paper trades before it can be promoted'];
          fillSimpleRows(rowsWrap, lines);
        }
      }
      if (lab && t === 'What this means' && e.parentElement && /backtest|worth watching/.test(e.parentElement.innerText)) {
        var rows = kvLike(e.parentElement);
        rows.forEach(function (r) {
          var key = r.key.trim();
          if (key === 'Profitable') setText(r.val, lab.profitable + ' of ' + lab.total + ' strategies are making money after fees in paper trading');
          if (key === 'Watch list') {
            setText(r.el0, 'Top paper earner');
            var top = lab.top_profitable && lab.top_profitable[0];
            setText(r.val, top ? top.id + ' ' + top.pair + ' \u00b7 ' + signed(top.net) + ' \u00b7 ' + top.trades + ' trades' : '\u2014');
          }
          if (key === 'Not promoted') setText(r.val, lab.ready + ' ready; each needs ' + lab.min_closed_trades + ' closed paper trades first');
        });
      }
      if (L && t === 'Top strategies at different leverage') {
        var wrap = e.parentElement && e.parentElement.children[1];
        if (wrap) {
          var rows = kvLike(wrap.parentElement).filter(function (r) { return /^(1x|2x|3x)$/.test(r.key.trim()); });
          rows.forEach(function (r) {
            var tr = levTier(r.key.trim());
            if (!tr) return;
            var txt = signed(tr.net) + ' \u00b7 ' + tr.dd + '% max drop' + (tr.tier === '1x' ? (tr.pass ? ' \u00b7 PASS' : ' \u00b7 FAIL') : '') + (tr.tier === '3x' ? (tr.pass ? ' \u00b7 PASSES 10% limit' : ' \u00b7 FAILS 10% limit') : (tr.tier === '2x' ? (tr.pass ? ' \u00b7 PASS' : ' \u00b7 FAILS 10% limit') : ''));
            setText(r.val, txt);
          });
        }
        var panel = e.closest('.td-bigwrap') || e.parentElement.parentElement;
        if (panel) leaves(panel).forEach(function (h) {
          if (h.textContent.trim() === '1X LEVERAGE BENCHMARK' || h.textContent.trim() === '1x Leverage Benchmark') setText(h, '1x Leverage Benchmark \u00b7 backtest rerun ' + L.rerun_day + ' ' + L.rerun + ' \u00b7 scaled to ' + money(L.capital, 0) + ' current paper capital');
        });
      }
      if (lab && /^WAVE 3 PROMOTE CANDIDATES/i.test(t)) setText(e, 'Paper Strategies Ready / Profitable');
    });
  }

  function kvLike(root) {
    var out = [];
    [...root.querySelectorAll('*')].forEach(function (row) {
      if (row.children.length === 2 && row.children[0].children.length === 0 && row.children[1].children.length === 0) {
        out.push({ key: row.children[0].textContent, val: row.children[1], el0: row.children[0] });
      }
    });
    return out;
  }
  function fillSimpleRows(wrap, lines) {
    if (!lines.length) return;
    if (wrap.getAttribute('data-fresh') === lines.join('|')) return;
    var first = wrap.children[0];
    if (!first) return;
    var clone = first.cloneNode(true);
    while (wrap.children.length > 1) wrap.removeChild(wrap.lastChild);
    var cells = leaves(clone);
    if (cells.length >= 2) { cells[0].textContent = 'Paper'; cells[cells.length - 1].textContent = lines[0]; }
    else clone.textContent = lines[0];
    wrap.replaceChild(clone, wrap.children[0]);
    wrap.setAttribute('data-fresh', lines.join('|'));
  }

  function syncTicker() {
    var lab = data && data.lab, L = data && data.leverage, sd = data && data.spot_desk, tr = data && data.trades;
    document.querySelectorAll('.td-ticker-item').forEach(function (it) {
      var spans = it.children;
      if (spans.length < 2) return;
      var label = spans[0].textContent.trim(), val = spans[1];
      if ((label === 'OPEN PAPER POSITIONS') && tr) {
        var opens = tr.rows.filter(function (r) { return r.open; });
        var desk = opens.filter(function (r) { return r.desk !== 'Strategy Lab'; }).length;
        setText(spans[0], 'OPEN PAPER POSITIONS');
        setText(val, opens.length + ' open \u00b7 ' + desk + ' desk positions' + (lab ? ' \u00b7 ' + lab.open_positions + ' strategy lab' : ''));
      }
      if ((label === 'SPOT v2-wave3' || label === 'SPOT DESK') && sd) {
        setText(spans[0], 'SPOT DESK');
        setText(val, money(sd.balance) + (sd.positions.length ? ' \u00b7 ' + sd.positions.map(function (p) { return p.pair.split('/')[0] + ' long'; }).join(', ') : ' \u00b7 flat'));
      }
      if ((/^WAVE 3 PROMOTE/.test(label) || /^PAPER STRATEGIES READY/.test(label)) && lab) {
        setText(spans[0], 'PAPER STRATEGIES READY (' + lab.ready + ')');
        var top = (lab.top_profitable || []).slice(0, 4).map(function (s) { return s.id + ' ' + signed(s.net); }).join(' \u00b7 ');
        setText(val, lab.ready + ' ready \u00b7 ' + lab.profitable + ' profitable in paper' + (top ? ' \u00b7 top: ' + top : ''));
      }
      if ((label === 'LEVERAGE BENCH' || /^LEVERAGE BENCH \(backtest/.test(label)) && L) {
        var t1 = levTier('1x'), t2 = levTier('2x'), t3 = levTier('3x');
        setText(spans[0], 'LEVERAGE BENCH (backtest ' + L.rerun_day + ')');
        if (t1 && t2 && t3) setText(val, '1x ' + signed(t1.net) + ' (' + t1.dd + '% DD ' + (t1.pass ? 'PASS' : 'FAIL') + ') \u00b7 2x ' + signed(t2.net) + ' (' + t2.dd + '% DD ' + (t2.pass ? 'PASS' : 'FAIL') + ') \u00b7 3x ' + t3.dd + '% DD ' + (t3.pass ? 'PASS' : 'FAIL'));
      }
      if (label === 'WAVE 3 FEES') {
        setText(spans[0], 'WAVE 3 FEES (backtest Dec 20)');
      }
    });
    leaves(document).forEach(function (e) {
      if (inHefe(e)) return;
      var t = e.textContent;
      if (/27 bots · El Hefé \+ 26 specialists/.test(t) && /updated /.test(t) && feed) {
        var nt = t.replace(/updated [^·]*$/, 'updated ' + feed.updated_at_pt);
        setText(e, nt);
      }
    });
  }

  function syncSpotDesk() {
    var sd = data && data.spot_desk;
    var sec = document.querySelector('[data-drop="spot"]');
    if (!sd || !sec) return;
    leaves(sec).forEach(function (e) {
      var t = e.textContent;
      if (/^Balance .* in paper money · updated /.test(t)) {
        setText(e, 'Balance ' + money(sd.balance) + ' in paper money · updated ' + sd.updated + ' PT · only buys with limit orders, never chases a price spike');
      }
    });
    var p = sd.positions[0];
    var cards = [...sec.querySelectorAll('b')].filter(function (b) { return /\/USD$/.test(b.textContent.trim()); });
    if (!cards.length) return;
    var card = cards[0].parentElement.parentElement;
    var head = cards[0];
    var badge = cards[0].parentElement.children[1];
    var rows = kvLike(card);
    function setRow(name, value) {
      var r = rows.find(function (r) { return r.key.trim() === name; });
      if (r) setText(r.val, value);
      return r;
    }
    if (p) {
      var sym = p.pair.split('/')[0];
      setText(head, p.pair);
      setText(badge, 'ACTIVE LONG');
      var bought = rows.find(function (r) { return r.key.trim() === 'Bought'; });
      if (bought) setText(bought.val, Number(p.qty).toFixed(6) + ' ' + sym + ' at ' + money(p.entry) + ' (' + p.entry_day + ', ' + p.entry_time + ')');
      setRow('Now', money(p.mark));
      var pl = setRow('Profit / loss', signed(p.unreal) + ' so far');
      if (pl) pl.val.style.color = Number(p.unreal) >= 0 ? '#39ff88' : '#ff3b7f';
      var tpPct = p.tp && p.entry ? ((p.tp - p.entry) / p.entry * 100).toFixed(1) : null;
      setRow('Sell target', money(p.tp) + (tpPct ? ' (+' + tpPct + '%)' : ''));
      setRow('Stop loss', money(p.stop));
    } else {
      setText(badge, 'FLAT · WATCHING');
    }
  }

  function syncLevSection() {
    var L = data && data.leverage;
    var sec = document.querySelector('[data-drop="lev"]');
    if (!L || !sec) return;
    leaves(sec).forEach(function (e) {
      var t = e.textContent.trim();
      if (/^1x vs 2x vs 3x Leverage Benchmark · 4-Sleeve Portfolio/.test(t)) {
        setText(e, '1x vs 2x vs 3x Leverage Benchmark · 4-Sleeve Portfolio (' + money(L.capital, 0) + ' current paper, backtest rerun ' + L.rerun_day + ' ' + L.rerun + ')');
      }
    });
    var tables = sec.querySelectorAll('table');
    if (tables[0]) {
      var rows = [...tables[0].tBodies[0].rows];
      rows.forEach(function (r) {
        if (r.cells.length < 7) return;
        var label = r.cells[0].textContent.trim();
        if (/^Wave 3 Base$/i.test(label) || /^Base sizing$/i.test(label)) {
          r.remove();
          return;
        }
        var t = levTier(label);
        if (!t) return;
        setText(r.cells[1], money(t.start || L.capital, 0));
        setText(r.cells[2], signed(t.net));
        var ret = Number(t.ret);
        if (!isFinite(ret)) {
          var start = Number(t.start || L.capital);
          ret = start ? (Number(t.net) / start) * 100 : NaN;
        }
        setText(r.cells[3], isFinite(ret) ? ((ret > 0 ? '+' : '') + ret.toFixed(2) + '%') : '—');
        setText(r.cells[4], Number(t.dd).toFixed(2) + '%');
        var verdict;
        var dd = Number(t.dd);
        if (t.pass === true) verdict = label === '1x' ? 'SAFE · PASS' : 'PASS';
        else if (t.pass === false && isFinite(dd) && dd > 10) verdict = 'FAIL · DD >10%';
        else if (t.pass === false) verdict = 'FAIL';
        else if (isFinite(dd) && dd > 10) verdict = 'DD >10%';
        else if (isFinite(dd)) verdict = 'Within 10% drop';
        else verdict = '—';
        setText(r.cells[6], verdict);
        colorNum(r.cells[2], t.net);
      });
    }
    if (tables[1]) {
      var srows = [...tables[1].tBodies[0].rows];
      srows.forEach(function (r, i) {
        var s = (L.sleeves || [])[i];
        if (!s || r.cells.length < 7) return;
        setText(r.cells[0], s.id);
        setText(r.cells[1], s.pair);
        setText(r.cells[2], signed(s.base_net) + ' / ' + fmtDd(s.base_dd));
        ['1x', '2x', '3x'].forEach(function (k, j) {
          var x = s[k] || {};
          setText(r.cells[3 + j], signed(x.net) + ' / ' + fmtDd(x.dd));
        });
        setText(r.cells[6], s['3x'] && s['3x'].liq === false ? 'BLOCKED' : 'OK');
      });
    }
  }
  function fmtDd(x) { return x == null ? '\u2014' : Number(x).toFixed(2) + '%'; }
  function colorNum(cell, n) {
    var target = cell.querySelector('*') || cell;
    if (target.style) target.style.color = Number(n) >= 0 ? '#39ff88' : '#ff3b7f';
  }

  function statusLabel(s) {
    if (s === 'PROMOTE_CANDIDATE') return 'READY';
    if (s === 'INSUFFICIENT_TRADES') return 'PAPER <20 TRADES';
    return String(s || '').replace(/_/g, ' ');
  }

  function syncLab() {
    var lab = data && data.lab;
    var panel = document.querySelector('.td-lab-panel');
    if (!lab || !panel) return;
    leaves(panel).forEach(function (e) {
      var t = e.textContent.trim();
      if (/^50-Strategy Lab · Wave 3 Leaderboard/i.test(t)) setText(e, 'Strategy Lab · Paper Trading Leaderboard (' + lab.total + ' strategies, updated ' + lab.updated + ')');
      if (/^Wave 3 · 50 US futures strategies/.test(t)) setText(e, 'Paper trading results · ' + lab.total + ' strategies · ' + lab.profitable + ' profitable · ' + lab.ready + ' ready to promote (needs ' + lab.min_closed_trades + ' closed paper trades) · ' + lab.open_positions + ' open paper positions · tick #' + lab.tick);
      if (/^ALL \(\d+\)$/i.test(t)) setText(e, 'ALL (' + lab.total + ')');
      if (/^PROMOTE \(\d+\)$/i.test(t)) setText(e, 'READY (' + lab.ready + ')');
      if (/^WATCH \(\d+\)$/i.test(t)) setText(e, 'PROFITABLE (' + lab.profitable + ')');
      if (/^REJECT \(\d+\)$/i.test(t)) setText(e, 'LOSING (' + (lab.total - lab.profitable) + ')');

    });
    panel.querySelectorAll('.td-drop-title').forEach(function (e) {
      [...e.childNodes].forEach(function (n) {
        if (n.nodeType === 3 && /Show Ranked Strategies/i.test(n.nodeValue)) {
          var nt = n.nodeValue.replace(/1\D\d+ \(\d+ items\)/i, '1\u2013' + lab.total + ' (' + lab.total + ' items)');
          if (nt !== n.nodeValue) n.nodeValue = nt;
        }
      });
    });
    var table = panel.querySelector('table');
    if (!table || !table.tBodies[0]) return;
    var body = table.tBodies[0];
    var rows = lab.rows || [];
    if (!body.rows.length) return;
    while (body.rows.length < rows.length) body.appendChild(body.rows[0].cloneNode(true));
    while (body.rows.length > rows.length) body.removeChild(body.rows[body.rows.length - 1]);
    rows.forEach(function (s, i) {
      var r = body.rows[i];
      if (r.cells.length < 12) return;
      var vals = [i + 1, s.id, s.name, s.type, s.pair, s.trades, (s.win == null ? '0.0' : Number(s.win).toFixed(1)) + '%', signed(s.net), (s.dd == null ? '0.00' : Number(s.dd).toFixed(2)) + '%', s.pf == null ? '0.00' : Number(s.pf).toFixed(2), s.hold || '', statusLabel(s.status)];
      vals.forEach(function (v, j) { setText(r.cells[j], v); });
      colorNum(r.cells[7], s.net);
    });

    var feat = panel.querySelector('.td-s50-block');
    var top = rows[0];
    if (feat && top) {
      var hd = feat.children[0];
      if (hd && hd.children.length >= 2) {
        var ids = hd.children[0].querySelectorAll('span');
        if (ids.length >= 2) { setText(ids[0], top.id); setText(ids[1], top.name); }
        setText(hd.children[1], 'TOP PAPER · ' + statusLabel(top.status));
      }
      var grid = feat.children[1];
      if (grid) {
        var map = { 'Archetype:': top.type, 'Pair:': top.pair, 'Trades:': top.trades, 'Win rate:': (top.win == null ? '0.0' : Number(top.win).toFixed(1)) + '%', 'Net P&L:': signed(top.net), 'Max DD:': (top.dd == null ? '0.00' : Number(top.dd).toFixed(2)) + '%', 'Profit factor:': top.pf == null ? '0.00' : Number(top.pf).toFixed(2), 'Avg hold:': top.hold || '' };
        [...grid.children].forEach(function (d) {
          var lab = d.children[0], val = d.querySelector('b');
          if (!lab || !val) return;
          var key = lab.textContent.trim();
          if (key in map) setText(val, map[key]);
          if (key === 'Net P&L:') val.style.color = Number(top.net) >= 0 ? '#39ff88' : '#ff3b7f';
        });
      }
    }
    var top = rows[0];
    if (top) {
      var kv = kvLike(panel);
      var idLeaf = leaves(panel).find(function (e) { return e.textContent.trim() === top.id && !e.closest('table'); });
    }
  }

  function syncTrades() {
    var tr = data && data.trades;
    var sec = document.querySelector('[data-drop="trades"]');
    if (!tr || !sec) return;
    leaves(sec).forEach(function (e) {
      if (/entry times PST · paper only/.test(e.textContent)) setText(e, tr.span + ' · entry times PT · paper only · ' + tr.open_count + ' open');
    });
    var table = sec.querySelector('table');
    if (!table || !table.tBodies[0] || !table.tBodies[0].rows.length) return;
    var body = table.tBodies[0];
    var filter = 'ALL';
    sec.querySelectorAll('button').forEach(function (b) {
      var t = b.textContent.trim().toUpperCase();
      if (['ALL', 'SPOT', 'FUTURES', 'OPEN'].indexOf(t) >= 0 && (b.classList.contains('on') || b.getAttribute('aria-pressed') === 'true')) filter = t;
    });
    var rows = tr.rows.filter(function (r) {
      if (filter === 'SPOT') return r.kind === 'spot';
      if (filter === 'FUTURES') return r.kind === 'futures';
      if (filter === 'OPEN') return r.open;
      return true;
    });
    var sig = filter + '|' + JSON.stringify(rows);
    while (body.rows.length < rows.length) body.appendChild(body.rows[0].cloneNode(true));
    while (body.rows.length > rows.length && body.rows.length > 1) body.removeChild(body.rows[body.rows.length - 1]);
    rows.forEach(function (t, i) {
      var r = body.rows[i];
      if (!r || r.cells.length < 11) return;
      var vals = [t.desk, t.id, t.pair, t.side, typeof t.entry === 'number' ? px(t.entry) : t.entry,
        typeof t.exit === 'number' ? px(t.exit) : t.exit, t.time + (t.day ? ' · ' + t.day : ''), t.hold,
        t.fees == null ? '\u2014' : money(t.fees), t.net == null ? (t.open ? 'open' : '\u2014') : signed(t.net), t.state];
      vals.forEach(function (v, j) { setText(r.cells[j], v); });
      if (t.net != null) colorNum(r.cells[9], t.net);
    });
    body.setAttribute('data-fresh', sig);
  }

  function syncSnapshot() {
    var sn = data && data.snapshot;
    var sec = document.querySelector('[data-drop="snapshot"]');
    if (!sn || !sec) return;
    leaves(sec).forEach(function (e) {
      var t = e.textContent.trim();
      if (/^Market Snapshot · /.test(t)) setText(e, 'Market Snapshot · ' + sn.as_of);
      if (/^Sources: signals.json/.test(t)) setText(e, 'Sources: signals.json (' + sn.as_of + '), spot and futures paper logs, strategy lab paper results (' + ((data.lab && data.lab.updated) || '') + '), leverage backtest rerun ' + ((data.leverage && data.leverage.rerun_day) || '') + ', live desk feed. Paper mode only \u2014 no live orders placed.');
    });
    var table = sec.querySelector('table');
    if (!table || !table.tBodies[0]) return;
    [...table.tBodies[0].rows].forEach(function (r) {
      var label = r.cells[0] && r.cells[0].textContent.trim();
      var src = sn.rows.find(function (x) { return x[0] === label; });
      if (!src || r.cells.length < 3) return;
      // Last price, bid/ask, 24h change, range update live in the page; keep those live values.
      if (['Last price', 'Bid / ask', '24h change', '24h low / high'].indexOf(label) >= 0) return;
      if (src[1] != null) setText(r.cells[1], src[1]);
      if (src[2] != null) setText(r.cells[2], src[2]);
    });
  }

  function syncPlanText() {
    leaves(document).forEach(function (e) {
      if (inHefe(e)) return;
      if (e.textContent.trim() === 'Stay at 1x for Wave 3') setText(e, 'Stay at 1x (lowest drawdown)');
    });
  }


  function syncLevCell() {
    var L = data && data.leverage;
    if (!L || !L.tiers) return;
    document.querySelectorAll('.td-stats.top .td-stat').forEach(function (b) {
      var k = b.querySelector('.k');
      var kt = k ? k.textContent.trim() : '';
      var isLev = b.getAttribute('data-kpi') === 'lev' || b.querySelector('.lev-cmp') || /^1x Leverage Benchmark/.test(kt);
      if (!isLev) return;
      var rows = ['1x', '2x', '3x', '5x'].map(function (name) { return levTier(name); }).filter(Boolean);
      if (rows.length < 4) return;

      var vw = window.innerWidth;
      if (window.__levLockVw !== vw) {
        window.__levLockVw = vw;
        window.__levLockH = null;
      }
      if (!window.__levLockH) {
        var h0 = b.getBoundingClientRect().height;
        if (h0 > 40) window.__levLockH = Math.round(h0 * 10) / 10;
      }
      if (window.__levLockH) {
        b.style.height = window.__levLockH + 'px';
        b.style.maxHeight = window.__levLockH + 'px';
        b.style.minHeight = window.__levLockH + 'px';
      }
      b.style.boxSizing = 'border-box';
      b.style.setProperty('overflow-x', 'hidden', 'important');
      b.style.setProperty('overflow-y', 'hidden', 'important');
      b.style.setProperty('overscroll-behavior', 'contain', 'important');
      if (b.scrollTop) b.scrollTop = 0;
      var wrap = b.querySelector(':scope > .bsp-lev-scroll');
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'bsp-lev-scroll';
        var existing = b.querySelector(':scope > .lev-cmp');
        if (existing) b.insertBefore(wrap, existing);
        else b.appendChild(wrap);
      }
      var nested = b.querySelector('.lev-cmp');
      if (nested && nested.parentNode !== wrap) wrap.appendChild(nested);
      wrap.style.display = '';
      if (!wrap.__levScrollBound) {
        wrap.__levScrollBound = true;
        wrap.addEventListener('scroll', function () { window.__levScroll = wrap.scrollTop; }, { passive: true });
      }

      var sig = JSON.stringify(rows.map(function (t) { return [t.tier, t.net, t.start, t.end, t.dd]; })) + '|' + (L.rerun || '') + '|' + (L.range_label || '') + '|' + (L.capital || '');
      var box = b.querySelector('.lev-cmp');
      if (box && box.getAttribute('data-sig') === sig.replace(/"/g, '') && box.getAttribute('data-bars') === '1') { // stored data-sig has quotes stripped
        [...b.children].forEach(function (ch) {
          if (!ch.classList.contains('lev-cmp') && !ch.classList.contains('bsp-lev-scroll') && ch.style.display !== 'none') ch.style.display = 'none';
        });
        return; // do not rewrite scroll position on refresh
      }
      var keep = wrap.scrollTop || 0;

      function dol(n) {
        var v = Number(n) || 0;
        return (v < 0 ? '-$' : '+$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
      function cash(n) {
        return '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
      var maxP = Math.max.apply(null, rows.map(function (t) { return Math.abs(Number(t.net) || 0); }).concat([1]));
      var maxD = Math.max.apply(null, rows.map(function (t) { return Number(t.dd) || 0; }).concat([1]));
      var narrow = b.getBoundingClientRect().width < 240;
      var fs = narrow ? 10 : 12;
      var html = '<div class="lev-cmp" data-bars="1" data-sig="' + sig.replace(/"/g, '') + '" style="font-family:inherit;text-align:left;color:#fff">' +
        '<div style="font-weight:800;font-size:' + (narrow ? 12 : 15) + 'px;line-height:1.15;color:#fff">Leverage comparison</div>' +
        '<div style="font-size:' + (narrow ? 9 : 10) + 'px;line-height:1.25;color:#c9d0f0;margin:2px 0 6px">' + (narrow ? 'Past prices · $25,000 start' : ('Simulation on past prices · ' + (L.range_label || '') + ' · start ' + cash(L.capital || 25000))) + '</div>' +
        (narrow ? '' : '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-weight:800;font-size:11px;line-height:1.2;color:#fff;margin-bottom:4px"><span>Profit after costs</span><span>Worst drop</span></div>') +
        rows.map(function (t) {
          var net = Number(t.net) || 0, dd = Number(t.dd) || 0;
          var pc = net < 0 ? '#ff6b6b' : '#36d399';
          var dc = dd > 10 ? '#ff6b6b' : '#36d399';
          var pw = Math.max(6, Math.abs(net) / maxP * 100);
          var dw = Math.max(6, dd / maxD * 100);
          var note = dd > 10 ? 'Over 10% drop' : 'Within 10% drop';
          if (narrow) {
            return '<div style="margin:0 0 8px;min-width:0">' +
              '<div style="font-weight:800;font-size:11px;line-height:1.2;margin-bottom:2px">' + t.tier + ' <span style="color:' + pc + '">' + dol(net) + '</span></div>' +
              '<div style="font-size:9px;line-height:1.2;color:#c9d0f0">' + (net < 0 ? 'Loss' : 'Profit') + '</div>' +
              '<div style="height:12px;background:rgba(255,255,255,.08);border-radius:4px;margin:2px 0"><div style="height:12px;width:' + pw.toFixed(1) + '%;min-width:' + (Math.abs(net) > 0 ? '46px' : '0') + ';background:' + pc + ';border-radius:4px"></div></div>' +
              '<div style="font-size:9px;line-height:1.25;color:#c9d0f0">Start ' + cash(t.start || L.capital || 25000) + '</div>' +
              '<div style="font-size:9px;line-height:1.25;color:#c9d0f0">End ' + cash(t.end) + '</div>' +
              '<div style="font-size:9px;line-height:1.2;color:#c9d0f0;margin-top:3px">Worst drop</div>' +
              '<div style="height:12px;background:rgba(255,255,255,.08);border-radius:4px;margin:2px 0"><div style="height:12px;width:' + dw.toFixed(1) + '%;background:' + dc + ';border-radius:4px"></div></div>' +
              '<div style="font-size:9px;line-height:1.25;color:' + dc + '">' + dd.toFixed(2) + '% · ' + note + '</div>' +
              '</div>';
          }
          return '<div style="margin:0 0 6px">' +
            '<div style="font-weight:800;font-size:' + fs + 'px;line-height:1.2;margin-bottom:2px">' + t.tier + '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start">' +
              '<div style="min-width:0;overflow:hidden"><div style="height:14px;background:rgba(255,255,255,.08);border-radius:4px"><div style="height:14px;width:' + pw.toFixed(1) + '%;background:' + pc + ';border-radius:4px"></div></div>' +
              '<div style="font-weight:800;font-size:' + fs + 'px;line-height:1.2;color:' + pc + ';margin-top:2px">' + dol(net) + '</div>' +
              '<div style="font-size:9.5px;line-height:1.2;color:#c9d0f0">Start ' + cash(t.start || L.capital || 25000) + '</div>' +
              '<div style="font-size:9.5px;line-height:1.2;color:#c9d0f0">End ' + cash(t.end) + '</div></div>' +
              '<div style="min-width:0;overflow:hidden"><div style="height:14px;background:rgba(255,255,255,.08);border-radius:4px"><div style="height:14px;width:' + dw.toFixed(1) + '%;background:' + dc + ';border-radius:4px"></div></div>' +
              '<div style="font-weight:800;font-size:' + fs + 'px;line-height:1.2;color:' + dc + ';margin-top:2px">' + dd.toFixed(2) + '%</div>' +
              '<div style="font-size:9.5px;line-height:1.2;color:' + dc + '">' + note + '</div></div>' +
            '</div></div>';
        }).join('') +
        '<div style="font-size:' + (narrow ? 8.5 : 9.5) + 'px;line-height:1.25;color:#8b95c9">Red bars are losses. BTC and SOL $9,375 each · other coins share $6,250.</div>' +
        '<div style="font-size:' + (narrow ? 8.5 : 9.5) + 'px;line-height:1.25;color:#8b95c9">Updated ' + (L.rerun || '') + ' · scroll inside this box</div>' +
        '</div>';
      var host = wrap.querySelector('.lev-cmp') || b.querySelector('.lev-cmp');
      if (!host) {
        host = document.createElement('div');
        host.className = 'lev-cmp';
        wrap.appendChild(host);
      } else if (host.parentNode !== wrap) {
        wrap.appendChild(host);
      }
      host.outerHTML = html;
      [...b.children].forEach(function (ch) {
        if (!ch.classList.contains('lev-cmp') && !ch.classList.contains('bsp-lev-scroll')) ch.style.display = 'none';
      });
      wrap.scrollTop = keep;
      window.__levScroll = keep;
    });
  }

  function syncPaperChart() {
    var lab = data && data.lab;
    if (!lab) return;
    document.querySelectorAll('.td-stats.top .td-stat').forEach(function (b) {
      if (b.getAttribute('data-kpi') !== 'promote' && !b.querySelector('.paper-break') && !/paper strateg|wave 3 promote/i.test((b.querySelector('.k') || {}).textContent || '')) return;
      if (b.closest && b.closest('[data-drop="hefe"]')) return;
      var passed = (lab.passed && lab.passed[0]) || null;
      var pname = passed ? ((passed.id === 'S31' ? 'Bitcoin 15-minute breakout' : (passed.name || passed.id)) + ' (' + passed.id + ')') : 'None yet';
      var pnet = passed ? signed(passed.net) : '';
      var sig = [lab.total, lab.profitable, lab.losing, lab.no_closed, lab.ready, pname, pnet, lab.updated].join('|');
      var box = b.querySelector('.paper-chart');
      if (box && box.getAttribute('data-sig') === sig) {
        [...b.children].forEach(function (ch) {
          if (!ch.classList.contains('paper-chart') && ch.style.display !== 'none') ch.style.display = 'none';
        });
        return;
      }
      var items = [
        { label: 'Profitable', n: Number(lab.profitable) || 0, color: '#36d399' },
        { label: 'Losing money', n: Number(lab.losing) || 0, color: '#ff6b6b' },
        { label: 'No closed trades', n: Number(lab.no_closed) || 0, color: '#8b95c9' },
        { label: 'Passed all tests', n: Number(lab.ready) || 0, color: '#ffe08a' }
      ];
      var maxN = Math.max.apply(null, items.map(function (x) { return x.n; }).concat([1]));
      var narrow = b.getBoundingClientRect().width < 240;
      var html = '<div class="paper-chart" data-sig="' + sig + '" style="font-family:inherit;text-align:left;color:#fff">' +
        '<div style="font-weight:800;font-size:' + (narrow ? 12 : 14) + 'px;line-height:1.15">Paper strategies</div>' +
        '<div style="font-size:' + (narrow ? 9 : 10) + 'px;line-height:1.25;color:#c9d0f0;margin:2px 0 6px">' + lab.total + ' strategies tested on paper</div>' +
        items.map(function (it) {
          var w = Math.max(it.n ? 6 : 0, it.n / maxN * 100);
          return '<div style="margin:0 0 7px">' +
            '<div style="display:flex;justify-content:space-between;gap:6px;font-size:' + (narrow ? 10 : 11) + 'px;line-height:1.2"><span>' + it.label + '</span><b style="color:' + it.color + '">' + it.n + '</b></div>' +
            '<div style="height:12px;background:rgba(255,255,255,.08);border-radius:4px;margin-top:2px"><div style="height:12px;width:' + w.toFixed(1) + '%;background:' + it.color + ';border-radius:4px"></div></div>' +
            '</div>';
        }).join('') +
        '<div style="font-size:' + (narrow ? 9 : 10) + 'px;line-height:1.25;color:#ffe08a">' + pname + (pnet ? ' ' + pnet : '') + '</div>' +
        '<div style="font-size:' + (narrow ? 8.5 : 9.5) + 'px;line-height:1.25;color:#8b95c9">Updated ' + (lab.updated || '') + '</div>' +
        '</div>';
      var hostp = b.querySelector(':scope > .paper-chart');
      if (!hostp) {
        hostp = document.createElement('div');
        hostp.className = 'paper-chart';
        b.appendChild(hostp);
      }
      hostp.outerHTML = html;
      [...b.children].forEach(function (ch) {
        if (!ch.classList.contains('paper-chart')) ch.style.display = 'none';
      });
    });
  }

  function syncRadar() {
    var R = window.__bullpenRadar, items = data && data.radar;
    if (!R || !items || !items.length) return;
    if (window.__floorRadarLive) return; // main bundle owns the Floor Radar (live bot telemetry)
    items.forEach(function (it, i) {
      var s = R[i];
      if (!s) return;
      if (it.tag) s.tag = it.tag;
      if (it.title) s.title = it.title;
      if (it.cat) s.cat = it.cat;
      if (it.by) s.by = it.by;
      if (it.at) s.at = it.at;
      if (it.rows) s.rows = it.rows;
    });
    if (items[0] && items[0].rows) window.__bullpenRadarRows = items[0].rows;
  }

  function syncComms() {
    var lab = data && data.lab;
    var top = lab && lab.top_profitable && lab.top_profitable[0];
    var repl = {
      'Fees down 76% in Wave 3': 'Wave 3 backtest fees were down 76% (Dec 20)',
      'S50 leads Wave 3': top ? top.id + ' leads paper trading at ' + signed(top.net) : null,
      'No strategy promoted yet': lab ? lab.ready + ' paper strategies ready to promote' : null
    };
    leaves(document).forEach(function (e) {
      var t = e.textContent.trim();
      if (t in repl && repl[t]) setText(e, repl[t]);
      else if (/^BTC holding above \$46\.8k$/.test(t)) {
        var b = window.__bullpenCoins && window.__bullpenCoins.meta.BTC;
        if (b && b.last) setText(e, 'BTC now ' + money(b.last, 0));
      }
    });
  }


  function money2(n) {
    var a = Math.abs(n);
    return (n < 0 ? '-$' : n > 0 ? '+$' : '$') + a.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function num(t) {
    var m = String(t || '').replace(/,/g, '').match(/([\-\u2212+]?)\$(\d+(?:\.\d+)?)/);
    if (!m) return null;
    var v = parseFloat(m[2]);
    return (m[1] === '-' || m[1] === '\u2212') ? -v : v;
  }
  function syncHefeDesks() {
    var eq = feed && feed.equity;
    var h = document.querySelector('[data-drop="hefe"]');
    if (!eq || !h || eq.spot_desk_pnl == null || eq.futures_desk_pnl == null) return;
    var svg = h.querySelector('svg[aria-label="Account balance allocation bars"]');
    if (!svg) return;
    var texts = [...svg.querySelectorAll('text')];
    var rows = {};
    for (var i = 0; i < texts.length; i++) {
      var nm = texts[i].textContent.trim();
      if (['26-bot book', 'Spot desk', 'Futures desk', 'Market Intel'].indexOf(nm) >= 0) {
        rows[nm] = { eq: texts[i + 1], pnl: texts[i + 2] };
      }
    }
    if (!rows['Spot desk'] || !rows['Futures desk'] || !rows['26-bot book'] || !rows['Market Intel']) return;
    var head = null;
    leaves(h).forEach(function (e) {
      if (head) return;
      var m = e.textContent.trim().match(/^\$[\d,]+\.\d\d\s*\u00b7\s*([\-\u2212+]?\$[\d,]+\.\d\d)$/);
      if (m) head = num(m[1]);
    });
    function balTxt(n) {
      return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    function restoreCents(name, baseEq) {
      var el = rows[name].eq;
      if (!el || baseEq == null) return;
      var shown = num(el.textContent);
      if (shown == null) return;
      if (Math.abs(shown - Math.round(baseEq)) < 0.001 && Math.abs(baseEq - Math.round(baseEq)) >= 0.001) {
        var txt = balTxt(baseEq);
        if (el.textContent !== txt) el.textContent = txt;
      }
    }
    var feedEq = {
      '26-bot book': Number(eq.all26_book_equity),
      'Spot desk': Number(eq.spot_equity),
      'Futures desk': Number(eq.futures_equity),
      'Market Intel': Number(eq.market_intel_equity)
    };
    Object.keys(feedEq).forEach(function (k) { restoreCents(k, feedEq[k]); });
    h.querySelectorAll('.hv-acct-legend > div').forEach(function (row) {
      var label = null;
      row.querySelectorAll('span').forEach(function (sp) {
        var t = sp.textContent.trim();
        if (!label && feedEq[t] != null) label = t;
      });
      if (!label) return;
      var val = null;
      row.querySelectorAll('span').forEach(function (sp) {
        if (sp.children.length === 0 && /^\$[\d,]+\.\d\d\s*\u00b7/.test(sp.textContent.trim())) val = sp;
      });
      if (!val) return;
      var shown = num(val.textContent);
      var baseEq = feedEq[label];
      if (shown == null || baseEq == null) return;
      if (Math.abs(shown - Math.round(baseEq)) < 0.001 && Math.abs(baseEq - Math.round(baseEq)) >= 0.001) {
        var pct = val.textContent.match(/\u00b7\s*[\d.]+%/);
        var txt = balTxt(baseEq) + (pct ? ' ' + pct[0] : '');
        if (val.textContent !== txt) val.textContent = txt;
      }
    });
    function adj(name, basePnl, baseEq) {
      var shown = num(rows[name].eq.textContent);
      if (shown == null || baseEq == null) return basePnl;
      return basePnl + (shown - baseEq);
    }
    var book = Math.round(adj('26-bot book', Number(eq.all26_book_pnl), Number(eq.all26_book_equity)) * 100) / 100;
    var spot = Math.round(adj('Spot desk', Number(eq.spot_desk_pnl), Number(eq.spot_equity)) * 100) / 100;
    var fut = Math.round(adj('Futures desk', Number(eq.futures_desk_pnl), Number(eq.futures_equity)) * 100) / 100;
    var mi = Math.round(adj('Market Intel', Number(eq.market_intel_pnl), Number(eq.market_intel_equity)) * 100) / 100;
    var vals = { '26-bot book': book, 'Spot desk': spot, 'Futures desk': fut, 'Market Intel': mi };
    Object.keys(vals).forEach(function (k) {
      var el = rows[k].pnl;
      if (!el) return;
      var txt = money2(vals[k]);
      if (el.textContent !== txt) el.textContent = txt;
      if (el.style) el.style.color = vals[k] < 0 ? '#ff3b5c' : '#39ff14';
    });
    var sum = Math.round((book + spot + fut + mi) * 100) / 100;
    var sumTxt = money2(sum);
    var startCap = 50000;
    var liveEq = Math.round((startCap + sum) * 100) / 100;
    var liveEqTxt = balTxt(liveEq);
    var liveEqWhole = '$' + Math.round(liveEq).toLocaleString('en-US');
    h.querySelectorAll('.hv-tile').forEach(function (tile) {
      var k = tile.querySelector('.hv-tile-k');
      var v = tile.querySelector('.hv-tile-v');
      if (k && v && /^combined paper$/i.test(k.textContent.trim()) && v.textContent !== liveEqWhole) v.textContent = liveEqWhole;
    });
    h.querySelectorAll('.hv-acct-donut text').forEach(function (tx) {
      var t = tx.textContent.trim();
      if (/^\$[\d,]+$/.test(t) && t !== liveEqWhole) tx.textContent = liveEqWhole;
    });
    leaves(h).forEach(function (e) {
      var t = e.textContent.trim();
      var m = t.match(/^\$[\d,]+\.\d\d\s*\u00b7\s*[\-\u2212+]?\$[\d,]+\.\d\d$/);
      if (!m) return;
      var nt = liveEqTxt + ' \u00b7 ' + sumTxt;
      if (e.textContent !== nt) e.textContent = nt;
    });
    h.querySelectorAll('.hv-tile').forEach(function (tile) {
      var k = tile.querySelector('.hv-tile-k');
      var s = tile.querySelector('.hv-tile-s');
      if (k && s && /^combined paper$/i.test(k.textContent.trim()) && s.textContent !== sumTxt) s.textContent = sumTxt;
    });
    h.querySelectorAll('.hv-acct-donut text').forEach(function (tx) {
      if (/^[\-\u2212+]?\$[\d,]+\.\d\d$/.test(tx.textContent.trim()) && tx.textContent !== sumTxt) tx.textContent = sumTxt;
    });
  }

  function syncActivePaperEquity() {
    var eq = feed && feed.equity;
    if (!eq || eq.spot_desk_pnl == null) return;
    var h = document.querySelector('[data-drop="hefe"]');
    var sum = null;
    if (h) {
      var svg = h.querySelector('svg[aria-label="Account balance allocation bars"]');
      if (svg) {
        var texts = [...svg.querySelectorAll('text')];
        var pnls = [];
        for (var i = 0; i < texts.length; i++) {
          var nm = texts[i].textContent.trim();
          if (['26-bot book', 'Spot desk', 'Futures desk', 'Market Intel'].indexOf(nm) >= 0 && texts[i + 2]) {
            var v = num(texts[i + 2].textContent);
            if (v != null) pnls.push(v);
          }
        }
        if (pnls.length === 4) sum = Math.round(pnls.reduce(function (a, b) { return a + b; }, 0) * 100) / 100;
      }
    }
    if (sum == null) return;
    var sumTxt = money2(sum);
    document.querySelectorAll('.td-stats.top .td-stat').forEach(function (card) {
      var k = card.querySelector('.k');
      var sub = card.querySelector('.s');
      if (!k || !sub || !/ACTIVE PAPER EQUITY/i.test(k.textContent)) return;
      var t = sub.textContent;
      var nt = t.replace(/^[\-\u2212+]?\$[\d,]+\.\d\d/, sumTxt);
      if (feed.desk_tick != null && feed.updated_at_pt) {
        nt = nt.replace(/Desk tick #\d+ \([^)]*\)/, 'Desk tick #' + feed.desk_tick + ' (' + feed.updated_at_pt + ')');
      }
      if (nt !== t) sub.textContent = nt;
      var v = card.querySelector('.v');
      if (v && eq.combined_paper_equity != null && eq.combined_pnl != null) {
        var startCap = 50000;
        var liveEqTxt = '$' + (Math.round((startCap + sum) * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        if (v.textContent !== liveEqTxt) v.textContent = liveEqTxt;
      }
    });
    var topUn = null;
    document.querySelectorAll('.td-stats.top .td-stat').forEach(function (card) {
      var k = card.querySelector('.k');
      var v = card.querySelector('.v');
      if (k && v && /^unrealized p&l$/i.test(k.textContent.trim()) && /\$/.test(v.textContent)) topUn = v.textContent.trim();
    });
    var panel = document.querySelector('[data-drop="hefe"]');
    if (topUn && panel) {
      panel.querySelectorAll('.hv-tile').forEach(function (tile) {
        var k = tile.querySelector('.hv-tile-k');
        var v = tile.querySelector('.hv-tile-v');
        if (k && v && /^unrealized p&l$/i.test(k.textContent.trim()) && /^n\/a$/i.test(v.textContent.trim())) v.textContent = topUn;
      });
    }
  }

  function syncHefeData() {
    var lab = data && data.lab;
    var h = document.querySelector('[data-drop="hefe"]');
    if (!lab || !h) return;
    leaves(h).forEach(function (e) {
      var t = e.textContent.trim();
      if (t === 'WAVE 3 REVIEW') setText(e, 'PAPER STRATEGY REVIEW');
      if (/^\d+ promote candidates$/.test(t)) setText(e, lab.ready + ' paper strategies ready');
    });
  }

  function apply() {
    try { keepChartsVisible(); } catch (e) {}
    if (!data) return;
    [syncCoins, syncKpis, syncDetails, syncTicker, syncSpotDesk, syncLevSection, syncLab, syncTrades, syncSnapshot, syncPlanText, syncLevCell, syncPaperChart, syncRadar, syncComms, syncHefeData, syncHefeDesks, syncActivePaperEquity].forEach(function (fn) {
      try { fn(); } catch (e) { /* keep other sections updating */ }
    });
  }

  function pull() {
    fetch(FEED + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (g) {
      var f = g && g.files && g.files['live-desk-state.json'];
      if (!f || !f.content) return;
      feed = JSON.parse(f.content);
      if (feed && feed.bullpen) { data = feed.bullpen; apply(); }
    }).catch(function () {});
  }

  function keepChartsVisible() {
    var st = document.getElementById('bullpen-chart-visible');
    if (!st) {
      st = document.createElement('style');
      st.id = 'bullpen-chart-visible';
      st.textContent = '.td-stats.top .td-stat[data-kpi="lev"]>.lev-cmp,.td-stats.top .td-stat[data-kpi="lev"]>.bsp-lev-scroll>.lev-cmp,.td-stats.top .td-stat[data-kpi="promote"]>.paper-chart{display:block !important;width:100% !important;min-width:0 !important;overflow:visible !important}' +
        '.td-stats.top .td-stat[data-kpi="lev"]>:not(.lev-cmp):not(.bsp-lev-scroll),.td-stats.top .td-stat[data-kpi="promote"]>:not(.paper-chart){display:none !important}' +
        '.td-stats.top .td-stat[data-kpi="lev"]{overflow:hidden !important}' +
        '.td-stats.top .td-stat[data-kpi="lev"]::after{content:none !important;display:none !important;opacity:0 !important;animation:none !important;background:none !important;box-shadow:none !important}' +
        '.td-stats.top .td-stat[data-kpi="lev"]>.bsp-lev-scroll{display:block !important;flex:1 1 auto !important;min-height:0 !important;height:auto !important;max-height:100% !important;width:100% !important;overflow-x:hidden !important;overflow-y:scroll !important;-webkit-overflow-scrolling:touch;touch-action:pan-y !important;overscroll-behavior-y:contain;scrollbar-width:thin;scrollbar-color:#39ff88 #0a1a10}' +
        '.td-stats.top .td-stat[data-kpi="lev"]>.bsp-lev-scroll::-webkit-scrollbar{width:8px;-webkit-appearance:none;display:block}' +
        '.td-stats.top .td-stat[data-kpi="lev"]>.bsp-lev-scroll::-webkit-scrollbar-track{background:#0a1a10;border-radius:4px}' +
        '.td-stats.top .td-stat[data-kpi="lev"]>.bsp-lev-scroll::-webkit-scrollbar-thumb{background:#39ff88;border-radius:4px;min-height:24px}';
      document.head.appendChild(st);
    } else if (st.parentNode && st.parentNode.lastChild !== st) {
      document.head.appendChild(st);
    }
  }

  function start() {
    pull();
    setInterval(pull, 60000);
    setInterval(apply, 250);
    var queued = false;
    var obs = new MutationObserver(function () {
      if (queued || !data) return;
      queued = true;
      queueMicrotask(function () {
        queued = false;
        try { syncHefeDesks(); } catch (e) {}
        try { syncActivePaperEquity(); } catch (e) {}
      });
    });
    obs.observe(document.documentElement, { subtree: true, childList: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
