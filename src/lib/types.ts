export type Tier = 1 | 2 | 3;

export interface FieldDef {
  /** 저장 키 */
  key: string;
  label: string;
  /** 이 항목이 나타나기 시작하는 등급 */
  tier: Tier;
  /** 압축본에서 살아남는 우선순위 (낮을수록 먼저 살아남음) */
  priority: number;
  wide?: boolean;
  area?: boolean;
  options?: readonly string[];
  placeholder?: string;
}

export interface GroupDef {
  id: string;
  en: string;
  kr: string;
  fields: readonly FieldDef[];
}

export interface Character {
  id: string;
  tier: Tier;
  data: Record<string, string>;
  abil: Record<string, string>;
}
