import { NextResponse } from "next/server";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

const file = () => path.join(process.cwd(), "office", "state.json");

export async function GET() {
  try {
    return NextResponse.json(JSON.parse(await readFile(file(), "utf8")));
  } catch {
    return NextResponse.json({ error: "state not found" }, { status: 404 });
  }
}

// Local-only dashboard: writes state.json directly. shortcut: no auth/locking, add both before exposing publicly.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "bad body" }, { status: 400 });

  const state = JSON.parse(await readFile(file(), "utf8"));
  const now = new Date().toISOString();

  if (body.type === "message" && typeof body.text === "string" && body.text.trim()) {
    state.activity.unshift({ at: now, agent: "user", text: body.text.trim().slice(0, 300) });
  } else if (body.type === "approval" && (body.decision === "allow" || body.decision === "deny")) {
    const ap = (state.approvals ?? []).find((x: { id: string; status: string }) => x.id === body.id && x.status === "pending");
    if (!ap) return NextResponse.json({ error: "approval not found" }, { status: 404 });
    ap.status = body.decision === "allow" ? "allowed" : "denied";
    ap.decidedAt = now;
    state.activity.unshift({ at: now, agent: ap.agent, text: `${ap.status === "allowed" ? "✔ disetujui" : "✘ ditolak"}: ${ap.text}` });
  } else {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }

  state.activity = state.activity.slice(0, 30);
  state.updatedAt = now;
  await writeFile(file(), JSON.stringify(state, null, 2));
  return NextResponse.json({ ok: true });
}
