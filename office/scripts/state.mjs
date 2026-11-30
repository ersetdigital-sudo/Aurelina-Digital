import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const statePath = join(here, "..", "state.json");

function parseFlags(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith("--")) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = true;
      }
    }
  }
  return flags;
}

async function load() {
  return JSON.parse(await readFile(statePath, "utf8"));
}

async function save(state) {
  state.updatedAt = new Date().toISOString();
  state.source = "live";
  state.metrics = {
    ...state.metrics,
    orders: state.orders.length,
    working: state.agents.filter((a) => a.status === "working").length,
    done: state.orders.filter((o) => o.stage === "done").length,
  };
  await writeFile(statePath, JSON.stringify(state, null, 2));
}

function pushActivity(state, agent, text) {
  state.activity.unshift({ at: new Date().toISOString(), agent, text });
  state.activity = state.activity.slice(0, 30);
}

const [cmd, a, b, ...rest] = process.argv.slice(2);
const flags = parseFlags([b, ...rest].filter((x) => x !== undefined));

if (!cmd) {
  console.log("Usage:\n  node office/scripts/state.mjs agent <id> <status> [--task \"...\"] [--progress 0-100]\n  node office/scripts/state.mjs order <id> <stage> [--progress 0-100] [--note \"...\"]\n  node office/scripts/state.mjs activity \"<text>\" [--agent <id>]");
  process.exit(0);
}

const state = await load();

if (cmd === "agent") {
  const agent = state.agents.find((x) => x.id === a);
  if (!agent) {
    console.error(`agent not found: ${a}`);
    process.exit(1);
  }
  if (b) agent.status = b;
  if (flags.task) agent.task = flags.task;
  if (flags.progress !== undefined) agent.progress = Number(flags.progress);
  agent.updatedAt = new Date().toISOString();
  pushActivity(state, agent.id, `${agent.name} -> ${agent.status}${agent.task ? ` · ${agent.task}` : ""}`);
  await save(state);
  console.log(`agent ${agent.id}: ${agent.status} ${agent.progress}%`);
} else if (cmd === "order") {
  const order = state.orders.find((x) => x.id === a);
  if (!order) {
    console.error(`order not found: ${a}`);
    process.exit(1);
  }
  if (b) order.stage = b;
  if (flags.progress !== undefined) order.progress = Number(flags.progress);
  if (flags.note) order.note = flags.note;
  if (flags.agent) order.agent = flags.agent;
  order.updatedAt = new Date().toISOString();
  pushActivity(state, order.agent, `${order.id} ${order.brand} -> ${order.stage}`);
  await save(state);
  console.log(`order ${order.id}: ${order.stage} ${order.progress}%`);
} else if (cmd === "activity") {
  const text = a;
  if (!text) {
    console.error("activity text required");
    process.exit(1);
  }
  pushActivity(state, flags.agent || "coordinator", text);
  await save(state);
  console.log("activity added");
} else if (cmd === "inbox") {
  // Prints unread dashboard messages (agent "user") oldest-first, then marks them read.
  const unread = state.activity.filter((e) => e.agent === "user" && !e.read).reverse();
  if (!unread.length) console.log("(inbox kosong)");
  for (const e of unread) {
    console.log(`[${e.at}] ${e.text}`);
    e.read = true;
  }
  if (unread.length) await save(state);
} else if (cmd === "ask") {
  // ask <agent-id> "<what needs approval>" -> pending Allow/Deny card on /office
  if (!state.agents.find((x) => x.id === a) || !b) {
    console.error("usage: ask <agent-id> \"text\"");
    process.exit(1);
  }
  state.approvals = state.approvals ?? [];
  state.approvals.push({ id: `ap-${Date.now()}`, agent: a, text: b, status: "pending", at: new Date().toISOString() });
  pushActivity(state, a, `butuh persetujuan: ${b}`);
  await save(state);
  console.log("approval requested");
} else {
  console.error(`unknown command: ${cmd}`);
  process.exit(1);
}
