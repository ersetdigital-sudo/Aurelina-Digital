import { readFile } from "node:fs/promises";

const token = process.env.SUPABASE_ACCESS_TOKEN;
const file = process.argv[2];
const projectRef = process.argv[3] ?? "xtvahlemufnamqlpblxu";
const maxChars = Number(process.argv[4] ?? 3000);

if (!token) {
  console.error("SUPABASE_ACCESS_TOKEN is required");
  process.exit(1);
}
if (!file) {
  console.error("usage: node office/scripts/apply-supabase-sql.mjs <file.sql> [projectRef] [maxChars]");
  process.exit(1);
}

function splitSql(sql) {
  const statements = [];
  let buf = "";
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inLineComment = false;
  let inBlockComment = false;
  let dollarTag = null;

  while (i < sql.length) {
    const ch = sql[i];
    const next = sql[i + 1];

    if (inLineComment) {
      buf += ch;
      if (ch === "\n") inLineComment = false;
      i++;
      continue;
    }
    if (inBlockComment) {
      buf += ch;
      if (ch === "*" && next === "/") {
        buf += next;
        i += 2;
        inBlockComment = false;
      } else {
        i++;
      }
      continue;
    }
    if (dollarTag) {
      if (sql.startsWith(dollarTag, i)) {
        buf += dollarTag;
        i += dollarTag.length;
        dollarTag = null;
      } else {
        buf += ch;
        i++;
      }
      continue;
    }
    if (inSingle) {
      buf += ch;
      if (ch === "'" && next === "'") {
        buf += next;
        i += 2;
      } else {
        if (ch === "'") inSingle = false;
        i++;
      }
      continue;
    }
    if (inDouble) {
      buf += ch;
      if (ch === '"') inDouble = false;
      i++;
      continue;
    }
    if (ch === "-" && next === "-") {
      buf += "--";
      i += 2;
      inLineComment = true;
      continue;
    }
    if (ch === "/" && next === "*") {
      buf += "/*";
      i += 2;
      inBlockComment = true;
      continue;
    }
    if (ch === "'") {
      buf += ch;
      inSingle = true;
      i++;
      continue;
    }
    if (ch === '"') {
      buf += ch;
      inDouble = true;
      i++;
      continue;
    }
    if (ch === "$") {
      const match = sql.slice(i).match(/^\$[A-Za-z0-9_]*\$/);
      if (match) {
        dollarTag = match[0];
        buf += dollarTag;
        i += dollarTag.length;
        continue;
      }
    }
    if (ch === ";") {
      statements.push(buf + ";");
      buf = "";
      i++;
      continue;
    }
    buf += ch;
    i++;
  }
  if (buf.trim()) statements.push(buf);
  return statements;
}

const sql = await readFile(file, "utf8");
const statements = splitSql(sql);
const chunks = [];
let chunk = "";
for (const statement of statements) {
  if (chunk.length + statement.length + 2 > maxChars) {
    if (chunk.trim()) chunks.push(chunk);
    chunk = "";
  }
  chunk += statement + "\n";
}
if (chunk.trim()) chunks.push(chunk);

console.log(`file=${file} statements=${statements.length} chunks=${chunks.length}`);

const url = `https://api.supabase.com/v1/projects/${projectRef}/database/query`;
for (let index = 0; index < chunks.length; index++) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: chunks[index] }),
  });
  const text = await res.text();
  if (!res.ok) {
    console.error(`chunk ${index + 1}/${chunks.length} failed: ${res.status} ${text.slice(0, 800)}`);
    process.exit(1);
  }
  console.log(`chunk ${index + 1}/${chunks.length} ok (${chunks[index].length} chars)`);
}
console.log("done");
