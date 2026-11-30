# AI Office

Kantor AI untuk produksi web top-up/PPOB/game. Lihat `AGENTS.md` untuk aturan lengkap.

## Peta folder

```
AGENTS.md                     aturan kantor
.commandcode/agents/          7 subagent (brief, prompt, review, convert, data, qa, deploy)
.commandcode/skills/          playbook: brief, moda prompt, convert, qa, state
office/
  state.json                  state untuk dashboard /office
  catalog.json                katalog master (nominal & harga riset)
  scripts/seed.mjs            isi contoh 25 order
  scripts/state.mjs           update agent/order/activity
  orders/<slug>/              brief.md, moda-prompt.md, mockup/, theme.json
```

## Lihat visual

Jalankan dev server, buka:

```
http://localhost:3001/office
```

Dashboard menampilkan agent, pipeline, aktivitas live, dan statistik katalog.

## Update state

```bash
node office/scripts/state.mjs agent moda-prompt working --task "Prompt ORD-05" --progress 55
node office/scripts/state.mjs order ORD-05 mockup --progress 50
node office/scripts/state.mjs activity "Mockup ORD-05 siap direview" --agent moda-prompt
```

## Alur per order

1. `intake-brief` → `office/orders/<slug>/brief.md`
2. `moda-prompt` → `moda-prompt.md` → paste ke Moda.app
3. `mockup-reviewer` → approve/revisi
4. `html-to-next` → repo Next.js (blocks + tokens)
5. `catalog-data` → sinkron `office/catalog.json`
6. `qa-reviewer` → build & flow
7. `deployer` → Supabase → GitHub → Vercel
