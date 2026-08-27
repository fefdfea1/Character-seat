"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GROUPS, TIERS } from "@/lib/fields";
import { buildCondensed, buildFull } from "@/lib/build";
import { loadStore, newCharacter, saveStore } from "@/lib/storage";
import type { Character, Tier } from "@/lib/types";
import Abilities from "./Abilities";
import Field from "./Field";
import Output from "./Output";
import Toast from "./Toast";

const BLANK: Character = { id: "", tier: 1, data: {}, abil: {} };

export default function CharacterSheet() {
  const [list, setList] = useState<Character[]>([]);
  const [currentId, setCurrentId] = useState("");
  const [limit, setLimit] = useState(1000);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const messageTimer = useRef<number | null>(null);

  /* 저장된 인물 불러오기 — 브라우저에서만 실행된다 */
  useEffect(() => {
    const stored = loadStore();
    const initial = stored.length ? stored : [newCharacter()];
    setList(initial);
    setCurrentId(initial[0].id);
    setReady(true);
  }, []);

  /* 작성하는 즉시 저장 */
  useEffect(() => {
    if (ready) saveStore(list);
  }, [list, ready]);

  useEffect(() => () => {
    if (messageTimer.current) window.clearTimeout(messageTimer.current);
  }, []);

  const current = list.find((c) => c.id === currentId) ?? BLANK;

  const notify = useCallback((text: string) => {
    setMessage(text);
    if (messageTimer.current) window.clearTimeout(messageTimer.current);
    messageTimer.current = window.setTimeout(() => setMessage(""), 1700);
  }, []);

  const update = useCallback(
    (change: (c: Character) => Character) => {
      setList((prev) => prev.map((c) => (c.id === currentId ? change(c) : c)));
    },
    [currentId],
  );

  const setField = useCallback(
    (key: string, value: string) =>
      update((c) => ({ ...c, data: { ...c.data, [key]: value } })),
    [update],
  );

  const setAbility = useCallback(
    (key: string, value: string) =>
      update((c) => ({ ...c, abil: { ...c.abil, [key]: value } })),
    [update],
  );

  const setTier = useCallback(
    (tier: Tier) => update((c) => ({ ...c, tier })),
    [update],
  );

  const addCharacter = useCallback(() => {
    const created = newCharacter();
    setList((prev) => [...prev, created]);
    setCurrentId(created.id);
  }, []);

  const removeCharacter = useCallback(() => {
    const name = current.data.name?.trim() || "이름 없는 인물";
    if (!window.confirm(`'${name}' 을(를) 지웁니다. 되돌릴 수 없습니다.`)) return;

    setList((prev) => {
      const rest = prev.filter((c) => c.id !== current.id);
      const next = rest.length ? rest : [newCharacter()];
      setCurrentId(next[0].id);
      return next;
    });
    notify("지웠습니다");
  }, [current, notify]);

  const full = useMemo(() => buildFull(current), [current]);
  const condensed = useMemo(() => buildCondensed(current, limit), [current, limit]);

  const copy = useCallback(
    async (text: string) => {
      if (!text.trim()) {
        notify("아직 새길 내용이 없습니다");
        return;
      }
      try {
        await navigator.clipboard.writeText(text);
        notify("복사했습니다");
      } catch {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand("copy");
          notify("복사했습니다");
        } catch {
          notify("복사에 실패했습니다. 직접 선택해 주세요");
        }
        area.remove();
      }
    },
    [notify],
  );

  return (
    <>
      <div className="scroll">
        <div className="roller roller--top" />

        <div className="sheet">
          <div className="crest">
            <h1>CHARACTER SHEET</h1>
            <p className="kr">캐 릭 터 작 성 시 트</p>
            <div className="rule"><span>❖</span></div>
          </div>

          <div className="marks">
            {list.map((c) => (
              <button
                key={c.id}
                type="button"
                className="mark"
                aria-current={c.id === currentId}
                onClick={() => setCurrentId(c.id)}
              >
                {c.data.name?.trim() || "이름 없는 인물"}
              </button>
            ))}
            <button type="button" className="mark mark--new" onClick={addCharacter}>
              ＋ 새 인물
            </button>
          </div>

          <div className="tiers">
            {TIERS.map((t) => (
              <button
                key={t.tier}
                type="button"
                className="tier"
                aria-pressed={current.tier === t.tier}
                onClick={() => setTier(t.tier)}
              >
                <b>{t.numeral}</b>
                <span>{t.name}</span>
                <small>{t.note}</small>
              </button>
            ))}
          </div>

          {GROUPS.map((group) => {
            const visible = group.fields.filter((f) => f.tier <= current.tier);
            const showAbilities = group.id === "deep" && current.tier >= 3;
            if (!visible.length && !showAbilities) return null;

            return (
              <section className="group" key={group.id}>
                <h2>{group.en}</h2>
                <p className="gk">{group.kr}</p>

                {showAbilities && (
                  <Abilities values={current.abil} onChange={setAbility} />
                )}

                <div className="grid">
                  {visible.map((def) => (
                    <Field
                      key={def.key}
                      def={def}
                      value={current.data[def.key] ?? ""}
                      onChange={(value) => setField(def.key, value)}
                    />
                  ))}
                </div>
              </section>
            );
          })}

          <div className="forge">
            <div className="forge-head">
              <div>
                <h2>TRANSCRIPTION</h2>
                <p className="gk">새겨진 글</p>
              </div>
              <label className="limit">
                압축본 글자 수
                <input
                  type="number"
                  inputMode="numeric"
                  min={100}
                  max={8000}
                  step={50}
                  value={limit}
                  onChange={(e) => setLimit(Math.max(100, Number(e.target.value) || 1000))}
                />
              </label>
            </div>

            <Output
              heading="FULL"
              text={full}
              count={`${full.length.toLocaleString()}자`}
              onCopy={() => copy(full)}
              copyLabel="전문 복사"
            />

            <Output
              heading="CONDENSED"
              text={condensed}
              count={`${condensed.length.toLocaleString()} / ${limit.toLocaleString()}자`}
              over={condensed.length > limit}
              onCopy={() => copy(condensed)}
              copyLabel="압축본 복사"
            >
              <button type="button" className="seal seal--ghost" onClick={removeCharacter}>
                이 인물 지우기
              </button>
            </Output>
          </div>
        </div>

        <div className="roller roller--bottom" />
      </div>

      <p className="foot">입력한 내용은 이 브라우저에만 저장됩니다. 어디로도 전송되지 않습니다.</p>

      <Toast message={message} />
    </>
  );
}
