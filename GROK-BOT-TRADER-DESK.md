# grok-bot-trader desk data

This file documents the **separate $100,000 paper desk**. It is never added to the existing **$50,000** El Hefé paper desk.

## Chosen data source

**Primary source:** [`assets/grok-bot-trader-desk.json`](assets/grok-bot-trader-desk.json)

**Optional live override:** if the existing gist feed  
`https://gist.githubusercontent.com/jschnepple-hash/4f9dc9ac03d3859eef9281fc57c7abb7/raw/live-desk-state.json`  
later includes a top-level key `grok_bot_trader` whose value is an object using this same schema, the page uses that object instead of the repo JSON.

The current gist feed does **not** include `grok_bot_trader`. Until that key is published, the page reads the repo JSON snapshot.

## Snapshot vs live

The initial payload is a **snapshot**, not a continuously live feed.

- `data_mode`: `"snapshot"`
- `continuously_live`: `false`
- `snapshot_at_pt` / `snapshot_at_iso`: when the snapshot was taken

The page labels this section as a snapshot with that timestamp. It does **not** present the $100,000 desk as continuously live unless a later payload sets `continuously_live` to `true` and `data_mode` to `"live"`.

To publish updates:

1. Edit `assets/grok-bot-trader-desk.json` and deploy, **or**
2. Add `grok_bot_trader` to the gist live feed using this schema.

Keep `$100,000` figures only inside this object. Do not add them to `equity.combined_paper_equity` or `equity.combined_pnl` on the $50,000 desk.

## Schema

| Field | Type | Meaning |
| --- | --- | --- |
| `schema_version` | number | Schema version. Current: `1`. |
| `desk_id` | string | Must be `grok-bot-trader`. |
| `desk_name` | string | Display name. |
| `paper_only` | boolean | Paper trading only. |
| `starting_capital_usd` | number | Desk capital. Current: `100000`. |
| `separate_from_usd` | number | The other desk's capital. Current: `50000`. |
| `do_not_combine_with_main_desk` | boolean | Must stay `true`. |
| `data_mode` | string | `"snapshot"` or `"live"`. |
| `continuously_live` | boolean | `false` for a snapshot. |
| `snapshot_at_pt` | string | Snapshot time in Pacific Time. |
| `snapshot_at_iso` | string | Snapshot time ISO-8601. |
| `status_updated_at_pt` | string | Last status edit in Pacific Time. |
| `status_updated_at_iso` | string | Last status edit ISO-8601. |
| `process.continuous_process` | string | e.g. `RUNNING`. |
| `process.restarted_at_pt` | string | Restart time in PT. |
| `process.watchdog` | string | Watchdog description. |
| `process.kill_switch` | string | e.g. `off`. |
| `equity_usd` | number | Desk equity. |
| `pnl_usd` | number | Desk net P&L in dollars. |
| `pnl_pct` | number | Desk net P&L in percent. |
| `realized_pnl_usd` | number | Realized P&L. |
| `unrealized_pnl_usd` | number | Unrealized P&L. |
| `fees_usd` | number | Fees. |
| `open_positions` | array | Open positions. Empty if none. |
| `fills` | array | Fills. Empty if none. |
| `markets` | string[] | Markets watched. |
| `agents.total` | number | Agent count. |
| `agents.chief_of_staff` | string | Chief of Staff name. |
| `agents.specialists[]` | object | `{ name, latest_run }`. |
| `group_chats[]` | object | `{ name, members[] }`. |
| `scheduled_checkins[]` | object | `{ id, name, schedule, schedule_pt, enabled }`. Show times in PT on the page. |
| `research.main_desk_latest_result` | object | `{ strategies_tested, passed, candidates, note }`. |
| `research.current_settings` | object | `{ provider, generations, generations_previous, strategies_per_agent, kept_per_symbol, bars }`. |
| `research.wider_search` | object | Applied/under-review status, isolated trial counts, next hunt time. |
| `risk_limits` | object | Exposure, halt, drawdown, data age, vol target, per-strategy, per-market, shorting, flags. |

## Current snapshot facts

- Process RUNNING, restarted 11:17 AM PT, watchdog on, paper only, kill switch off.
- Equity $100,000, P&L $0, no positions, no fills.
- Wider research search **has been applied**: `generations` 3 → 6; continuous desk restarted with that setting.
- Isolated trials: 5 of 6 seeds produced an approved candidate with 6 generations, versus 2 of 6 with 3 generations.
- Risk and validation limits unchanged.
- Next main research hunt: Dec 26, 2026, 6:00 PM PT.
- Latest main research result remains 639 tested, 0 passed.
