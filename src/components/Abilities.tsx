"use client";

import { ABILITIES } from "@/lib/fields";

interface Props {
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
}

export default function Abilities({ values, onChange }: Props) {
  return (
    <div className="abil">
      {ABILITIES.map(([key, label]) => (
        <div className="ab" key={key}>
          <label htmlFor={`ab-${key}`}>{label}</label>
          <input
            id={`ab-${key}`}
            type="number"
            inputMode="numeric"
            min={1}
            max={20}
            placeholder="–"
            value={values[key] ?? ""}
            onChange={(e) => onChange(key, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
