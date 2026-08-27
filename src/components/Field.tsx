"use client";

import type { FieldDef } from "@/lib/types";

interface Props {
  def: FieldDef;
  value: string;
  onChange: (value: string) => void;
}

export default function Field({ def, value, onChange }: Props) {
  const id = `fld-${def.key}`;
  const className = def.wide ? "f f--wide" : "f";

  return (
    <div className={className}>
      <label htmlFor={id}>{def.label}</label>

      {def.options ? (
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">— 선택 —</option>
          {def.options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      ) : def.area ? (
        <textarea
          id={id}
          rows={3}
          value={value}
          placeholder={def.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          placeholder={def.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}
