import type { Character } from "./types";

const KEY = "character-sheet.v1";

export function newCharacter(): Character {
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  return { id, tier: 1, data: {}, abil: {} };
}

/** 이 브라우저에만 저장된다. 어디로도 전송되지 않는다. */
export function loadStore(): Character[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (c): c is Character =>
        !!c && typeof c === "object" && typeof (c as Character).id === "string",
    ).map((c) => ({
      id: c.id,
      tier: (c.tier === 2 || c.tier === 3 ? c.tier : 1),
      data: c.data ?? {},
      abil: c.abil ?? {},
    }));
  } catch {
    return [];
  }
}

export function saveStore(list: Character[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* 저장 공간이 막혀 있어도 작성은 계속된다 */
  }
}
