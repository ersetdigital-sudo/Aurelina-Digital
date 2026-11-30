"use client";

import { useEffect, useMemo, useState } from "react";
import OfficeFloor from "./OfficeFloor";

type AgentStatus = "working" | "idle" | "blocked" | "done";

type Agent = {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  task: string;
  progress: number;
  tools: string[];
  avatar: string;
  accent: string;
  updatedAt?: string;
};

type Stage = { id: string; name: string; color: string };

type Order = {
  id: string;
  brand: string;
  niche: string;
  stage: string;
  progress: number;
  agent: string;
  updatedAt: string;
  note?: string;
};

type Activity = { at: string; agent: string; text: string };
type Catalog = { name: string; count: number; color: string };

type Approval = { id: string; agent: string; text: string; status: string };

type OfficeState = {
  approvals?: Approval[];
  updatedAt: string;
  source?: string;
  office: { name: string; studio: string; mode: string };
  metrics: { orders: number; working: number; done: number; brands: number; agents: number };
  agents: Agent[];
  pipeline: Stage[];
  orders: Order[];
  activity: Activity[];
  catalog: Catalog[];
};

const STATUS_META: Record<string, { label: string; color: string }> = {
  working: { label: "working", color: "#4d7c0f" },
  idle: { label: "idle", color: "#64748b" },
  blocked: { label: "blocked", color: "#dc2626" },
  done: { label: "done", color: "#047857" },
};

function ago(iso: string, now: number) {
  const t = new Date(iso).getTime();
  if (!Number.isFinite(t)) return "-";
  const s = Math.max(0, Math.floor((now - t) / 1000));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m`;
  return `${Math.floor(m / 60)}j`;
}

function clock(now: number) {
  return new Date(now).toLocaleTimeString("id-ID", { hour12: false });
}

// A working status without a heartbeat for this long is treated as idle, so a
// crashed or forgotten agent never sits at a desk forever.
const STALE_MS = 10 * 60 * 1000;

function effectiveStatus(agent: Agent, now: number): AgentStatus {
  if (agent.status !== "working") return agent.status;
  if (!agent.updatedAt) return "idle";
  const t = new Date(agent.updatedAt).getTime();
  if (!Number.isFinite(t) || now - t > STALE_MS) return "idle";
  return "working";
}

export default function OfficePage() {
  const [state, setState] = useState<OfficeState | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [mounted, setMounted] = useState(false);
  const [err, setErr] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/office", { cache: "no-store" });
        if (!res.ok) throw new Error("bad");
        const json = (await res.json()) as OfficeState;
        if (alive) {
          setState(json);
          setErr(false);
        }
      } catch {
        if (alive) setErr(true);
      }
    };
    load();
    const id = setInterval(load, 2000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const displayAgents = useMemo(
    () => (state?.agents ?? []).map((a) => ({ ...a, status: effectiveStatus(a, now) })),
    [state, now],
  );

  const agentMap = useMemo(() => {
    const map: Record<string, Agent> = {};
    for (const a of displayAgents) map[a.id] = a;
    return map;
  }, [displayAgents]);

  const [draft, setDraft] = useState("");
  const post = (body: object) =>
    fetch("/api/office", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    await post({ type: "message", text });
  };
  const decide = (id: string, decision: "allow" | "deny") => post({ type: "approval", id, decision });
  const pending = (state?.approvals ?? []).filter((a) => a.status === "pending");

  const workingCount = displayAgents.filter((a) => a.status === "working").length;
  const isLive = state?.source === "live";
  const badge = !state
    ? { label: "…", color: "#94a3b8" }
    : isLive
      ? { label: "LIVE", color: "#0a8f5a" }
      : { label: "DEMO", color: "#b45309" };

  const cards = [
    { label: "Total Order", value: state?.metrics.orders ?? 0, hint: `${state?.metrics.brands ?? 0} brand` },
    { label: "Sedang Jalan", value: workingCount, hint: "heartbeat <10m" },
    { label: "Selesai", value: state?.metrics.done ?? 0, hint: "live & handover" },
    { label: "Agent", value: state?.metrics.agents ?? 0, hint: "peran kantor" },
  ];

  const cardShell =
    "rounded-3xl border border-white/80 bg-white/75 ring-1 ring-black/5 backdrop-blur-xl shadow-[0_24px_60px_-34px_rgba(20,13,43,0.4)]";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6f3ec] text-[#1b1826]">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(1100px 600px at 10% -8%, rgba(198,244,50,0.28), transparent 60%), radial-gradient(900px 520px at 94% 0%, rgba(255,90,31,0.16), transparent 55%), radial-gradient(820px 620px at 50% 108%, rgba(139,92,246,0.14), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(27,24,38,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(27,24,38,0.045) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(circle at 50% 30%, black, transparent 78%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 30%, black, transparent 78%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#e2dacb] bg-white font-display text-lg font-extrabold text-[#ff5a1f] shadow-[0_10px_28px_-16px_rgba(20,13,43,0.35)]">
              AI
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                  {state?.office.name ?? "AI Office"}
                </h1>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold"
                  style={{
                    color: badge.color,
                    borderColor: `${badge.color}40`,
                    background: `${badge.color}14`,
                  }}
                  title={
                    isLive
                      ? "Status agent dari heartbeat state.mjs (maks 10 menit)"
                      : "State seed/demo. Status agent belum tentu real sampai ada heartbeat."
                  }
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: badge.color }} /> {badge.label}
                </span>
              </div>
              <p className="text-xs text-[#6f6a78]">
                {state?.office.studio ?? "PPOB & Game Storefront"} · cockpit agent
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-xl border border-[#e8e1d3] bg-white/80 px-3 py-2 text-right sm:block">
              <div className="text-[10px] uppercase tracking-widest text-[#9a94a3]">update</div>
              <div className="font-display text-sm font-bold text-[#1b1826]">
                {state ? ago(state.updatedAt, now) : "-"} lalu
              </div>
            </div>
            <div className="rounded-xl border border-[#e8e1d3] bg-white/80 px-3 py-2 text-right">
              <div className="text-[10px] uppercase tracking-widest text-[#9a94a3]">waktu</div>
              <div className="font-display text-sm font-bold tabular-nums text-[#1b1826]">
                {mounted ? clock(now) : "--:--:--"}
              </div>
            </div>
          </div>
        </header>

        {err ? (
          <div className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
            Gagal ambil state dari <code className="font-mono">/api/office</code>. Pastikan{" "}
            <code className="font-mono">office/state.json</code> ada (jalankan{" "}
            <code className="font-mono">node office/scripts/seed.mjs</code>).
          </div>
        ) : null}

        <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {cards.map((c) => (
            <div
              key={c.label}
              className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/75 p-5 ring-1 ring-black/5 backdrop-blur-xl shadow-[0_24px_60px_-34px_rgba(20,13,43,0.4)] transition hover:-translate-y-0.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#9a94a3]">{c.label}</div>
              <div className="mt-2 flex items-end gap-2">
                <span className="font-display text-3xl font-extrabold leading-none text-[#1b1826]">{c.value}</span>
                <span className="pb-0.5 text-[11px] text-[#9a94a3]">{c.hint}</span>
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-0 blur-2xl transition group-hover:opacity-100"
                style={{ background: "rgba(198,244,50,0.55)" }}
              />
            </div>
          ))}
        </section>

        <section className={`mt-6 overflow-hidden p-4 sm:p-5 ${cardShell}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-extrabold">Pixel Office</h2>
              <p className="text-[11px] text-[#9a94a3]">Day shift · working duduk di meja, idle jalan-jalan</p>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-[#9a94a3]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4d7c0f]" /> working
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#94a3b8]" /> idle · jalan-jalan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" /> blocked
              </span>
            </div>
          </div>
          <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_320px]">
            <OfficeFloor agents={displayAgents} />
            <aside className="relative mt-3 min-h-[360px] overflow-hidden rounded-3xl border border-white/70 bg-white/60 ring-1 ring-black/5">
              <div className="absolute inset-0 flex flex-col">
                <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
                  <span className="font-display text-sm font-extrabold"># office-general</span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#4d7c0f]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4d7c0f]" /> {workingCount} aktif
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 border-b border-black/5 p-3">
                  {[
                    { k: "AKTIF", v: `${workingCount}/${displayAgents.length}` },
                    { k: "ORDER", v: String(state?.metrics.orders ?? 0) },
                    {
                      k: "RATA2",
                      v: `${Math.round(displayAgents.reduce((s, a) => s + a.progress, 0) / Math.max(1, displayAgents.length))}%`,
                    },
                  ].map((m) => (
                    <div key={m.k} className="rounded-xl bg-white/80 px-2 py-1.5 ring-1 ring-black/5">
                      <div className="text-[8px] font-bold tracking-widest text-[#9a94a3]">{m.k}</div>
                      <div className="font-display text-sm font-extrabold tabular-nums">{m.v}</div>
                    </div>
                  ))}
                </div>
                <ol className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
                  {(state?.activity ?? []).slice(0, 20).map((e, i) => {
                    const a = agentMap[e.agent];
                    const isUser = e.agent === "user";
                    return (
                      <li key={`feed-${e.at}-${i}`} className="flex gap-2.5">
                        <div
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[11px] font-extrabold text-[#1b1826]"
                          style={{ background: isUser ? "#1b1826" : (a?.accent ?? "#cbd5e1"), color: isUser ? "#fff" : undefined }}
                        >
                          {isUser ? "K" : (a?.avatar ?? "?")}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-xs font-bold">{isUser ? "Kamu" : (a?.name ?? e.agent)}</span>
                            <span className="text-[10px] text-[#b0a99c]">{ago(e.at, now)}</span>
                          </div>
                          <div className="break-words text-xs leading-snug text-[#5f5a68]">{e.text}</div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                {pending.map((ap) => (
                  <div key={ap.id} className="mx-3 mb-2 rounded-2xl border border-[#f5c36b] bg-[#fffaf0] p-3">
                    <div className="text-[10px] font-bold text-[#b45309]">{agentMap[ap.agent]?.name ?? ap.agent} butuh persetujuan</div>
                    <div className="mt-1 break-words rounded-lg bg-white px-2 py-1.5 font-mono text-[11px]">{ap.text}</div>
                    <div className="mt-2 flex gap-2">
                      <button onClick={() => decide(ap.id, "allow")} className="rounded-lg bg-[#4d7c0f] px-3 py-1 text-[11px] font-bold text-white">
                        Allow
                      </button>
                      <button onClick={() => decide(ap.id, "deny")} className="rounded-lg border border-[#dc2626] px-3 py-1 text-[11px] font-bold text-[#dc2626]">
                        Deny
                      </button>
                    </div>
                  </div>
                ))}
                <form onSubmit={send} className="border-t border-black/5 p-3">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={300}
                    placeholder="Message #office-general"
                    className="w-full rounded-xl border border-black/10 bg-white/80 px-3 py-2 text-xs outline-none focus:border-[#4d7c0f]"
                  />
                </form>
              </div>
            </aside>
          </div>
        </section>

        <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1.65fr_1fr]">
          <div className="space-y-6">
            <section className={`p-4 sm:p-5 ${cardShell}`}>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-extrabold">Agent Console</h2>
                <span className="text-[11px] text-[#9a94a3]">{displayAgents.length} peran · auto-idle 10m</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {displayAgents.map((a) => {
                  const meta = STATUS_META[a.status] ?? STATUS_META.idle;
                  return (
                    <div
                      key={a.id}
                      className="relative overflow-hidden rounded-2xl border border-white bg-white/70 p-4 ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:bg-white"
                    >
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-80"
                        style={{ background: `linear-gradient(90deg, transparent, ${a.accent}, transparent)` }}
                      />
                      <div className="flex items-center gap-3">
                        <div
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-sm font-extrabold text-[#1b1826]"
                          style={{ background: a.accent }}
                        >
                          {a.avatar}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-bold">{a.name}</span>
                            <span
                              className="inline-flex shrink-0 items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9px] font-bold"
                              style={{
                                color: meta.color,
                                borderColor: `${meta.color}55`,
                                background: `${meta.color}14`,
                              }}
                            >
                              <span className="h-1 w-1 rounded-full" style={{ background: meta.color }} />
                              {meta.label}
                            </span>
                          </div>
                          <div className="truncate text-[11px] text-[#9a94a3]">{a.role}</div>
                        </div>
                      </div>
                      <div className="mt-2.5 line-clamp-2 min-h-[2.1rem] text-xs text-[#5f5a68]">{a.task || "-"}</div>
                      <div className="mt-2 flex items-center justify-between text-[10px] text-[#9a94a3]">
                        <span>{a.progress}%</span>
                        <span className="truncate pl-3 text-right">{a.tools.join(" · ")}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#eae3d6]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${a.progress}%`, background: a.accent }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className={`p-4 sm:p-5 ${cardShell}`}>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-extrabold">Pipeline Produksi</h2>
                <span className="text-[11px] text-[#9a94a3]">{state?.orders.length ?? 0} order</span>
              </div>
              <div className="mt-4 grid auto-cols-[minmax(180px,1fr)] grid-flow-col gap-3 overflow-x-auto pb-2">
                {(state?.pipeline ?? []).map((stage) => {
                  const items = (state?.orders ?? []).filter((o) => o.stage === stage.id);
                  return (
                    <div key={stage.id} className="rounded-2xl border border-white bg-white/50 p-3 ring-1 ring-black/5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1b1826]">
                          <span className="h-2 w-2 rounded-[3px]" style={{ background: stage.color }} />
                          {stage.name}
                        </span>
                        <span className="rounded-full bg-[#efe8db] px-1.5 py-0.5 text-[10px] font-bold text-[#6f6a78]">
                          {items.length}
                        </span>
                      </div>
                      <div className="mt-3 space-y-2">
                        {items.map((o) => {
                          const owner = agentMap[o.agent];
                          return (
                            <div key={o.id} className="rounded-xl border border-white bg-white p-2.5 shadow-sm ring-1 ring-black/5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate text-xs font-bold">{o.brand}</span>
                                <span className="shrink-0 text-[10px] text-[#9a94a3]">{o.progress}%</span>
                              </div>
                              <div className="truncate text-[10px] text-[#9a94a3]">
                                {o.id} · {o.niche}
                              </div>
                              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[#efe8db]">
                                <div
                                  className="h-full rounded-full"
                                  style={{ width: `${o.progress}%`, background: owner?.accent ?? stage.color }}
                                />
                              </div>
                            </div>
                          );
                        })}
                        {items.length === 0 ? (
                          <div className="rounded-lg border border-dashed border-[#e0d6c6] px-2 py-3 text-center text-[10px] text-[#b0a99c]">
                            kosong
                          </div>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className={`p-4 sm:p-5 ${cardShell}`}>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-extrabold">Katalog Riset</h2>
                <span className="text-[11px] text-[#9a94a3]">single source</span>
              </div>
              <div className="mt-4 space-y-3">
                {(state?.catalog ?? []).map((c) => {
                  const max = Math.max(...(state?.catalog ?? []).map((x) => x.count), 1);
                  return (
                    <div key={c.name}>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-[#5f5a68]">{c.name}</span>
                        <span className="tabular-nums text-[#9a94a3]">{c.count}</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#efe8db]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${(c.count / max) * 100}%`, background: c.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-[10px] leading-relaxed text-[#b0a99c]">
                Nominal & harga diambil dari <code className="font-mono text-[#6f6a78]">office/catalog.json</code> - dipakai semua web.
              </p>
            </section>
          </div>
        </div>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#e8e1d3] pt-4 text-[10px] text-[#9a94a3]">
          <span>
            Update state: <code className="font-mono text-[#6f6a78]">node office/scripts/state.mjs ...</code>
          </span>
          <span>{state ? `${state.metrics.orders} order · internal dashboard` : "internal dashboard"}</span>
        </footer>
      </div>
    </main>
  );
}
