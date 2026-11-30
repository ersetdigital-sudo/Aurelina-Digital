import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const officeDir = join(here, "..");
const now = Date.now();
const iso = (msAgo) => new Date(now - msAgo).toISOString();

// Seed = demo data. Every agent starts idle; a real run must heartbeat through
// `node office/scripts/state.mjs agent <id> working ...` to sit at a desk.
const agents = [
  { id: "coordinator", name: "Raka", role: "Orchestrator", status: "idle", task: "Standby · menunggu task", progress: 0, tools: ["agent", "task"], avatar: "R", accent: "#c6f432", updatedAt: iso(0) },
  { id: "intake-brief", name: "Nadia", role: "PM / Brief", status: "idle", task: "Standby · menunggu task", progress: 0, tools: ["read_file", "write_file"], avatar: "N", accent: "#22d3ee", updatedAt: iso(0) },
  { id: "moda-prompt", name: "Mira", role: "Design Prompt", status: "idle", task: "Standby · menunggu task", progress: 0, tools: ["read_file", "write_file"], avatar: "M", accent: "#8b5cf6", updatedAt: iso(0) },
  { id: "mockup-reviewer", name: "Dimas", role: "Design QA", status: "idle", task: "Standby · menunggu task", progress: 0, tools: ["read_file", "grep"], avatar: "D", accent: "#f472b6", updatedAt: iso(0) },
  { id: "html-to-next", name: "Bayu", role: "Converter", status: "idle", task: "Standby · menunggu task", progress: 0, tools: ["read_file", "write_file", "shell_command"], avatar: "B", accent: "#ff5a1f", updatedAt: iso(0) },
  { id: "catalog-data", name: "Sari", role: "Data & Harga", status: "idle", task: "Standby · menunggu task", progress: 0, tools: ["read_file", "write_file"], avatar: "S", accent: "#eab308", updatedAt: iso(0) },
  { id: "qa-reviewer", name: "Tiara", role: "Quality Gate", status: "idle", task: "Standby · menunggu task", progress: 0, tools: ["shell_command", "grep"], avatar: "T", accent: "#38bdf8", updatedAt: iso(0) },
  { id: "deployer", name: "Arga", role: "Supabase · GitHub · Vercel", status: "idle", task: "Standby · menunggu task", progress: 0, tools: ["shell_command"], avatar: "A", accent: "#22c55e", updatedAt: iso(0) },
  { id: "backend-integrator", name: "Bima", role: "Supabase Integration", status: "idle", task: "Standby · menunggu task", progress: 0, tools: ["read_file", "write_file", "edit_file", "grep", "glob", "shell_command"], avatar: "B", accent: "#14b8a6", updatedAt: iso(0) },
];

const pipeline = [
  { id: "brief", name: "Brief", color: "#c6f432" },
  { id: "prompt", name: "Moda Prompt", color: "#8b5cf6" },
  { id: "mockup", name: "Mockup", color: "#22d3ee" },
  { id: "convert", name: "Convert Next", color: "#ff5a1f" },
  { id: "wire", name: "Wire Supabase", color: "#14b8a6" },
  { id: "qa", name: "QA", color: "#eab308" },
  { id: "deploy", name: "Deploy", color: "#22c55e" },
  { id: "done", name: "Selesai", color: "#34d399" },
];

const brands = ["Lunasin", "PulsaKu", "TopUpin", "BayarCepat", "IsiPulsa", "DompetKu", "TokoPulsa", "KilatTopUp", "PulsaNow", "BayarGampang", "TopUpKita", "PulsaMurah", "SinergiPay", "PayLite", "IsiKu", "TopUpCepat", "PulsaExpress", "BayarPraktis", "DigitalKu", "TopUpZone", "PulsaHemat", "BayarSini", "IsiSaldo", "TopUpPro", "PulsaKita"];
const niches = ["PPOB", "Game", "Hybrid"];
const stages = ["brief", "prompt", "mockup", "convert", "wire", "qa", "deploy", "done"];
const agentByStage = { brief: "intake-brief", prompt: "moda-prompt", mockup: "mockup-reviewer", convert: "html-to-next", wire: "backend-integrator", qa: "qa-reviewer", deploy: "deployer", done: "coordinator" };
const dist = { brief: 3, prompt: 4, mockup: 4, convert: 3, wire: 2, qa: 3, deploy: 3, done: 3 };
const progressByStage = { brief: 18, prompt: 34, mockup: 50, convert: 66, wire: 76, qa: 82, deploy: 94, done: 100 };
const noteByStage = {
  brief: "Kumpulkan aset & copy",
  prompt: "Susun prompt Moda",
  mockup: "Mockup editable di Moda",
  convert: "Mapping blocks + theme tokens",
  wire: "Sambung Supabase + auth admin",
  qa: "Cek responsive & flow order",
  deploy: "Supabase env + Vercel",
  done: "Live & handover admin",
};

const orders = [];
let seq = 1;
for (const stage of stages) {
  for (let i = 0; i < dist[stage]; i++) {
    const index = seq - 1;
    orders.push({
      id: `ORD-${String(seq).padStart(2, "0")}`,
      brand: brands[index],
      niche: niches[index % 3],
      stage,
      progress: progressByStage[stage],
      agent: agentByStage[stage],
      updatedAt: iso(((seq * 53) % 900) * 1000),
      note: noteByStage[stage],
    });
    seq++;
  }
}

const activity = [
  { at: iso(12000), agent: "deployer", text: "ORD-23 PulsaKita live di Vercel" },
  { at: iso(34000), agent: "qa-reviewer", text: "ORD-20 lolos build & responsive" },
  { at: iso(58000), agent: "html-to-next", text: "ORD-13 dikonversi ke blocks + tokens" },
  { at: iso(65000), agent: "backend-integrator", text: "Shared Supabase module siap dipakai" },
  { at: iso(91000), agent: "mockup-reviewer", text: "Mockup ORD-09 disetujui" },
  { at: iso(120000), agent: "moda-prompt", text: "Prompt Moda ORD-05 siap dipakai" },
  { at: iso(160000), agent: "intake-brief", text: "Brief ORD-02 lengkap (aset QRIS masuk)" },
  { at: iso(210000), agent: "catalog-data", text: "22 paket data & 10 token PLN tersinkron" },
  { at: iso(260000), agent: "coordinator", text: "25 order dibagi ke pipeline" },
];

const catalog = [
  { name: "Pulsa", count: 14, color: "#c6f432" },
  { name: "Paket Data", count: 22, color: "#22d3ee" },
  { name: "Token PLN", count: 10, color: "#eab308" },
  { name: "Game", count: 67, color: "#ff5a1f" },
  { name: "Streaming", count: 32, color: "#8b5cf6" },
  { name: "Uang Elektronik", count: 5, color: "#38bdf8" },
  { name: "Tagihan", count: 6, color: "#f472b6" },
];

const state = {
  updatedAt: new Date(now).toISOString(),
  source: "seed",
  office: { name: "AI Office", studio: "PPOB & Game Storefront", mode: "running" },
  metrics: {
    orders: orders.length,
    working: agents.filter((a) => a.status === "working").length,
    done: orders.filter((o) => o.stage === "done").length,
    brands: 25,
    agents: agents.length,
  },
  agents,
  pipeline,
  orders,
  activity,
  catalog,
};

await mkdir(officeDir, { recursive: true });
await writeFile(join(officeDir, "state.json"), JSON.stringify(state, null, 2));
console.log(`seed ok: ${orders.length} order, ${agents.length} agent`);
