---
name: office-state
description: Update the AI Office dashboard state (agents, orders, activity) so the visual cockpit at /office reflects real progress.
---

# Office State

Dashboard: `/office` membaca `office/state.json` via `GET /api/office`.
Jangan edit `state.json` manual saat runtime — pakai script.

## Commands

```bash
# agent
node office/scripts/state.mjs agent <id> <status> --task "..." --progress 60

# order
node office/scripts/state.mjs order <id> <stage> --progress 66 --note "..."

# activity
node office/scripts/state.mjs activity "pesan" --agent <id>

# reset contoh
node office/scripts/seed.mjs
```

Agent ids: `coordinator`, `intake-brief`, `moda-prompt`, `mockup-reviewer`, `html-to-next`, `catalog-data`, `qa-reviewer`, `deployer`.
Status: `working | idle | blocked | done`.
Stage: `brief | prompt | mockup | convert | qa | deploy | done`.

## Aturan
- Update state setiap pindah tahap atau selesai task.
- Teks activity singkat, sebut order/brand.
- Jangan taruh secret di state.
