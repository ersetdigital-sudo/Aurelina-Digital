"use client";

import { Fragment, useEffect, useState } from "react";

type AgentStatus = "working" | "idle" | "blocked" | "done";

type Agent = {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  task: string;
  progress: number;
  avatar: string;
  accent: string;
};

type Facing = "front-left" | "front-right" | "rear-left" | "rear-right";

type Spot = { x: number; y: number; facing: Facing; z: number };

// Positions are percentages of the room art (1508 x 1126), measured from the
// Claude-Office layout (MIT). Feet sit on (x, y), so sprites translate up.
const SPOTS: Spot[] = [
  { x: 27.4, y: 70.0, facing: "rear-left", z: 85 },
  { x: 37.9, y: 68.2, facing: "rear-right", z: 85 },
  { x: 26.9, y: 59.2, facing: "front-left", z: 40 },
  { x: 38.5, y: 55.2, facing: "rear-left", z: 58 },
  { x: 48.9, y: 52.9, facing: "rear-right", z: 70 },
  { x: 38.8, y: 43.6, facing: "front-left", z: 30 },
  { x: 52.7, y: 78.8, facing: "rear-left", z: 95 },
  { x: 65.9, y: 75.8, facing: "rear-right", z: 95 },
  { x: 55.2, y: 66.8, facing: "front-left", z: 55 },
];

const DESKS: { x: number; y: number; facing: "left-front" | "left-rear" | "right-front" | "right-rear" }[] = [
  { x: 42.4, y: 50.4, facing: "left-rear" },
  { x: 46.7, y: 53.0, facing: "left-front" },
  { x: 39.9, y: 55.2, facing: "right-front" },
  { x: 31.4, y: 64.8, facing: "left-rear" },
  { x: 35.4, y: 67.5, facing: "left-front" },
  { x: 27.9, y: 70.0, facing: "right-front" },
  { x: 59.0, y: 73.7, facing: "left-rear" },
  { x: 62.6, y: 76.0, facing: "left-front" },
  { x: 55.4, y: 78.7, facing: "right-front" },
  { x: 66.6, y: 71.1, facing: "right-rear" },
];

const AGENT_SCENE: Record<
  string,
  { sprite: string; spot: number; height: number; seat: "rear-left" | "rear-right" }
> = {
  coordinator: { sprite: "Me-1", spot: 4, height: 14.2, seat: "rear-right" },
  "intake-brief": { sprite: "employee-1", spot: 2, height: 13, seat: "rear-left" },
  "moda-prompt": { sprite: "Frontend-dev-1", spot: 3, height: 13, seat: "rear-left" },
  "mockup-reviewer": { sprite: "employee-2", spot: 1, height: 13, seat: "rear-right" },
  "html-to-next": { sprite: "dev-1", spot: 0, height: 13, seat: "rear-left" },
  "catalog-data": { sprite: "employee-3", spot: 5, height: 13, seat: "rear-left" },
  "qa-reviewer": { sprite: "security-audit-1", spot: 6, height: 13, seat: "rear-left" },
  deployer: { sprite: "dev-2", spot: 7, height: 13, seat: "rear-right" },
  "backend-integrator": { sprite: "explore-1", spot: 8, height: 13, seat: "rear-left" },
};

// Patrol loops on the open floor, in room percentages. One per agent, offset so
// two idle agents do not walk the same line.
const ROUTES: { x: number; y: number }[][] = [
  [{ x: 43, y: 72 }, { x: 48, y: 75 }, { x: 51, y: 70 }, { x: 46, y: 67 }, { x: 43, y: 72 }],
  [{ x: 42, y: 82 }, { x: 50, y: 86 }, { x: 56, y: 83 }, { x: 48, y: 79 }, { x: 42, y: 82 }],
  [{ x: 58, y: 60 }, { x: 66, y: 56 }, { x: 72, y: 62 }, { x: 64, y: 65 }, { x: 58, y: 60 }],
  [{ x: 50, y: 62 }, { x: 56, y: 66 }, { x: 60, y: 60 }, { x: 54, y: 56 }, { x: 50, y: 62 }],
];

const STATUS_META: Record<AgentStatus, { color: string; label: string }> = {
  working: { color: "#4d7c0f", label: "working" },
  idle: { color: "#94a3b8", label: "idle" },
  blocked: { color: "#dc2626", label: "blocked" },
  done: { color: "#047857", label: "done" },
};

const CSS = `
@keyframes office-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
.office-bob { animation: office-bob 2.4s ease-in-out infinite; }
@keyframes office-ping { 0% { box-shadow: 0 0 0 0 rgba(220,38,38,.45); } 70% { box-shadow: 0 0 0 6px rgba(220,38,38,0); } 100% { box-shadow: 0 0 0 0 rgba(220,38,38,0); } }
.office-ping { animation: office-ping 1.8s ease-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .office-bob, .office-ping { animation: none; }
}
`;

function Nameplate({ agent, above }: { agent: Agent; above: number }) {
  const meta = STATUS_META[agent.status] ?? STATUS_META.idle;
  return (
    <div
      className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/80 bg-white/70 px-2 py-0.5 shadow-[0_6px_18px_-6px_rgba(20,13,43,0.35)] ring-1 ring-black/5 backdrop-blur-md"
      style={{ bottom: `${above}%` }}
    >
      <div className="flex items-center gap-1 whitespace-nowrap text-[8px] font-semibold tracking-tight text-[#1b1826] sm:text-[9px]">
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            agent.status === "working" || agent.status === "blocked" ? "office-ping" : ""
          }`}
          style={{ background: meta.color }}
        />
        <span className="truncate">{agent.name}</span>      </div>
      <div className="mt-1 h-0.5 w-full min-w-[54px] overflow-hidden rounded-full bg-[#e8e1d3]">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${Math.min(100, Math.max(0, agent.progress))}%`, background: agent.accent }}
        />
      </div>
    </div>
  );
}

function Walker({ agent, sprite, start, index }: { agent: Agent; sprite: string; start: Spot; index: number }) {
  const route = ROUTES[index % ROUTES.length];
  // Start on the route (offset for agents sharing one) so nobody crosses a desk getting there.
  const [pos, setPos] = useState(route[Math.floor(index / ROUTES.length) * 2]);
  const [facing, setFacing] = useState<"front-left" | "front-right">("front-right");
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setFrame((f) => (f + 1) % 4), 150);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let step = Math.floor(index / ROUTES.length) * 2;
    const id = setInterval(() => {
      step = (step + 1) % route.length;
      const next = route[step];
      setPos((prev) => {
        setFacing(next.x >= prev.x ? "front-right" : "front-left");
        return next;
      });
    }, 2500);
    return () => clearInterval(id);
  }, [route]);

  return (
    <div
      className="absolute"
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        height: "13%",
        transform: "translate(-50%, -100%)",
        zIndex: Math.round(pos.y) + 10,
        transition: "left 2.5s linear, top 2.5s linear",
      }}
      title={`${agent.name} · ${agent.role}\n${agent.task || "-"}\n${agent.status}`}
    >
      <img
        src={`/office/characters/walk/${sprite}-${facing}-walk${frame + 1}.webp`}
        alt={agent.name}
        draggable={false}
        className="h-full w-auto select-none"
        style={{ imageRendering: "pixelated", filter: "drop-shadow(0 0 0.5px rgba(15,23,42,0.85))" }}
      />
      <Nameplate agent={agent} above={100} />
    </div>
  );
}

export default function OfficeFloor({ agents }: { agents: Agent[] }) {
  const placed = agents.map((agent, i) => {
    const scene = AGENT_SCENE[agent.id];
    const spot = SPOTS[scene?.spot ?? i % SPOTS.length];
    return {
      agent,
      spot,
      sprite: scene?.sprite ?? "employee-3",
      height: scene?.height ?? 13,
      seat: scene?.seat ?? "rear-left",
      index: i,
    };
  });

  const working = agents.filter((a) => a.status === "working").length;
  const idle = agents.filter((a) => a.status === "idle").length;

  return (
    <div
      className="relative mt-3 overflow-hidden rounded-3xl border border-white/70 shadow-[0_24px_60px_-30px_rgba(20,13,43,0.35)] ring-1 ring-black/5"
      style={{ background: "radial-gradient(circle at 50% 44%, #ffffff 0%, #f5f2ea 52%, #e9eef5 100%)" }}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div
        className="relative mx-auto w-full max-w-[1100px]"
        style={{ aspectRatio: "1508 / 1126" }}
        data-testid="pixel-office"
      >
        <img
          src="/office/office-day-light.png"
          alt="Kantor isometrik pixel art"
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-contain"
          style={{ filter: "drop-shadow(0 26px 34px rgba(20,13,43,0.16))" }}
        />

        {DESKS.map((d, i) => (
          <img
            key={`desk-${i}`}
            src={`/office/furniture/standing-desk-${d.facing}.png`}
            alt=""
            draggable={false}
            className="pointer-events-none absolute w-auto select-none"
            style={{
              left: `${d.x}%`,
              top: `${d.y}%`,
              height: "17%",
              transform: "translate(-50%, -100%)",
              zIndex: Math.round(d.y),
              imageRendering: "pixelated",
              filter: "drop-shadow(0 1px 0 rgba(15,23,42,0.16))",
            }}
          />
        ))}

        {placed.map(({ agent, spot, sprite, height, seat, index }) => {
          if (agent.status === "idle") {
            return <Walker key={agent.id} agent={agent} sprite={sprite} start={spot} index={index} />;
          }

          if (agent.status === "working") {
            return (
              <Fragment key={agent.id}>
                <img
                  src="/office/furniture/meeting-chair-rear-left.webp"
                  alt=""
                  draggable={false}
                  className="pointer-events-none absolute w-auto select-none"
                  style={{
                    left: `${spot.x}%`,
                    top: `${spot.y + 1.6}%`,
                    height: "9%",
                    transform: `translate(-50%, -100%)${seat === "rear-right" ? " scaleX(-1)" : ""}`,
                    zIndex: Math.round(spot.y) + 11,
                    imageRendering: "pixelated",
                    filter: "drop-shadow(0 1px 0 rgba(15,23,42,0.16))",
                  }}
                />
                <div
                  className="absolute"
                  style={{
                    left: `${spot.x}%`,
                    top: `${spot.y - 0.8}%`,
                    height: `${height}%`,
                    transform: "translate(-50%, -100%)",
                    zIndex: Math.round(spot.y) + 10,
                  }}
                  title={`${agent.name} · ${agent.role}\n${agent.task || "-"}\n${agent.progress}%`}
                >
                  <img
                    src={`/office/characters/seated/${sprite}-${seat}.png`}
                    alt={agent.name}
                    draggable={false}
                    className="h-full w-auto select-none"
                    style={{ imageRendering: "pixelated", filter: "drop-shadow(0 0 0.5px rgba(15,23,42,0.85))" }}
                  />
                  <Nameplate agent={agent} above={82} />
                </div>
              </Fragment>
            );
          }

          return (
            <div
              key={agent.id}
              className="absolute"
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                height: `${height}%`,
                transform: "translate(-50%, -100%)",
                zIndex: Math.round(spot.y) + 10,
              }}
              title={`${agent.name} · ${agent.role}\n${agent.task || "-"}\n${agent.progress}%`}
            >
              <img
                src={`/office/characters/${sprite}-${spot.facing}.png`}
                alt={agent.name}
                draggable={false}
                className={`h-full w-auto select-none ${agent.status === "blocked" ? "office-bob" : ""}`}
                style={{ imageRendering: "pixelated", filter: "drop-shadow(0 0 0.5px rgba(15,23,42,0.85))" }}
              />
              <Nameplate agent={agent} above={100} />
            </div>
          );
        })}

        <div className="pointer-events-none absolute left-3 top-3 z-[120] flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#3f3a4a] shadow-[0_6px_18px_-6px_rgba(20,13,43,0.3)] ring-1 ring-black/5 backdrop-blur-md sm:text-[10px]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4d7c0f]" />
          {working} working · {idle} jalan-jalan
        </div>

        <div className="pointer-events-none absolute bottom-3 right-3 z-[120] rounded-full bg-white/80 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[#8a8494] backdrop-blur sm:text-[9px]">
          pixel office · MIT art
        </div>
      </div>
    </div>
  );
}
