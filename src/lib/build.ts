import { ABILITIES, GROUPS } from "./fields";
import type { Character } from "./types";

interface Row {
  group: string;
  label: string;
  value: string;
  priority: number;
  order: number;
}

const flatten = (v: string) => v.replace(/\s*\n\s*/g, " ").trim();

/** 채워진 항목만 뽑아 한 줄짜리 행으로 만든다. */
export function collectRows(c: Character): Row[] {
  const rows: Row[] = [];
  let order = 0;

  for (const g of GROUPS) {
    if (g.id === "deep" && c.tier >= 3) {
      const scores = ABILITIES
        .filter(([key]) => (c.abil[key] ?? "").trim())
        .map(([key, label]) => `${label} ${c.abil[key].trim()}`);
      if (scores.length) {
        rows.push({ group: g.id, label: "능력치", value: scores.join(" · "), priority: 8, order: order++ });
      }
    }

    for (const f of g.fields) {
      if (f.tier > c.tier) continue;
      const value = flatten(c.data[f.key] ?? "");
      if (!value) continue;
      rows.push({ group: g.id, label: f.label, value, priority: f.priority, order: order++ });
    }
  }
  return rows;
}

const line = (r: Row) => `${r.label}: ${r.value}`;

/** 전문 — 구역 사이를 빈 줄로 띄운다. */
export function buildFull(c: Character): string {
  const rows = collectRows(c);
  const blocks: string[] = [];
  let group = "";
  let buf: string[] = [];

  for (const r of rows) {
    if (r.group !== group) {
      if (buf.length) blocks.push(buf.join("\n"));
      buf = [];
      group = r.group;
    }
    buf.push(line(r));
  }
  if (buf.length) blocks.push(buf.join("\n"));
  return blocks.join("\n\n");
}

/**
 * 압축본 — 글자 수 상한에 맞춰 우선순위가 낮은 항목부터 덜어낸다.
 * 남은 항목은 원래 순서로 되돌려 출력한다.
 */
export function buildCondensed(c: Character, limit: number): string {
  const rows = collectRows(c);
  const byPriority = [...rows].sort((a, b) => a.priority - b.priority || a.order - b.order);

  const kept: Row[] = [];
  let length = 0;

  for (const r of byPriority) {
    const text = line(r);
    const cost = text.length + (kept.length ? 1 : 0); // 줄바꿈 한 글자
    if (length + cost > limit) continue;
    kept.push(r);
    length += cost;
  }

  return kept.sort((a, b) => a.order - b.order).map(line).join("\n");
}
