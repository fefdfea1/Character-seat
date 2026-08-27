import type { GroupDef, Tier } from "./types";

export const SPEECH = [
  "반말", "존댓말", "무뚝뚝한 반말", "정중한 존댓말",
  "고풍스러운 말투", "퉁명스러운 반말", "나긋한 존댓말", "사투리",
] as const;

export const ALIGN = [
  "질서 선", "중립 선", "혼돈 선",
  "질서 중립", "완전 중립", "혼돈 중립",
  "질서 악", "중립 악", "혼돈 악",
] as const;

export const ABILITIES = [
  ["str", "완력"], ["dex", "민첩"], ["con", "체력"],
  ["int", "지식"], ["wis", "통찰"], ["cha", "매력"],
] as const;

export const TIERS: { tier: Tier; numeral: string; name: string; note: string }[] = [
  { tier: 1, numeral: "I",   name: "약전",   note: "여섯 항목 · 즉석" },
  { tier: 2, numeral: "II",  name: "상세전", note: "성격과 배경까지" },
  { tier: 3, numeral: "III", name: "정밀전", note: "TRPG 시트 기반" },
];

export const GROUPS: readonly GroupDef[] = [
  {
    id: "basic", en: "IDENTITY", kr: "기본",
    fields: [
      { key: "name",    label: "이름",         tier: 1, priority: 1, placeholder: "세리스" },
      { key: "race",    label: "종족",         tier: 1, priority: 2, placeholder: "인간 / 엘프 / 수인 …" },
      { key: "age",     label: "나이 · 외견",   tier: 1, priority: 1, placeholder: "24 / 스물 초반으로 보임" },
      { key: "concept", label: "한 줄 컨셉",    tier: 1, priority: 1, wide: true, placeholder: "냉정한 암살자지만 동물에게만 무르다" },
      { key: "look",    label: "외모 묘사",     tier: 2, priority: 3, wide: true, area: true, placeholder: "은발을 대충 묶었고 회색 눈. 왼쪽 눈가에 오래된 흉터." },
    ],
  },
  {
    id: "nature", en: "NATURE", kr: "성격",
    fields: [
      { key: "traits", label: "핵심 성향 셋", tier: 2, priority: 2, wide: true, placeholder: "냉정함, 의심이 많음, 은근한 다정함" },
      { key: "merit",  label: "장점",        tier: 2, priority: 6, placeholder: "위기에서 판단이 빠르다" },
      { key: "flaw",   label: "결점 · 약점",  tier: 2, priority: 4, placeholder: "사과할 줄 모른다" },
      { key: "trauma", label: "트라우마",     tier: 2, priority: 7, wide: true, area: true, placeholder: "3년 전 동료를 잃은 밤. 비 오는 날을 견디지 못한다." },
    ],
  },
  {
    id: "voice", en: "VOICE", kr: "말투",
    fields: [
      { key: "speech", label: "말투",           tier: 1, priority: 2, options: SPEECH },
      { key: "tic",    label: "말버릇",          tier: 2, priority: 5, placeholder: "말끝을 흐린다 / “…뭐, 됐고.”" },
      { key: "shift",  label: "감정이 고조되면",  tier: 2, priority: 5, wide: true, placeholder: "화가 나면 오히려 존댓말로 바뀐다" },
    ],
  },
  {
    id: "past", en: "ORIGIN", kr: "배경",
    fields: [
      { key: "origin", label: "출신",             tier: 2, priority: 6, placeholder: "북부 국경 마을" },
      { key: "role",   label: "역할 · 직업",       tier: 2, priority: 5, placeholder: "길드 소속 정보상" },
      { key: "event",  label: "중요한 과거 사건",   tier: 2, priority: 7, wide: true, area: true, placeholder: "열여섯에 마을이 불탔고 혼자 살아남았다." },
    ],
  },
  {
    id: "bond", en: "RELATION", kr: "관계 · {{char}} 는 상대역",
    fields: [
      { key: "start",  label: "시작 상황 · 관계",         tier: 1, priority: 2, wide: true, area: true, placeholder: "{{char}}와 같은 부대에 있었다. 그 밤 이후로 서로 말을 아꼈고, 오늘 국경 초소에서 다시 마주쳤다." },
      { key: "stance", label: "{{char}}에 대한 초기 태도", tier: 2, priority: 4, placeholder: "쉽게 믿지는 않지만 등은 맡긴다" },
      { key: "why",    label: "호감 · 적대의 이유",        tier: 2, priority: 6, placeholder: "무너진 갱도에서 끌어내 준 게 그였으니까" },
    ],
  },
  {
    id: "code", en: "CONDUCT", kr: "행동 원칙",
    fields: [
      { key: "never",  label: "절대 하지 않는 것", tier: 2, priority: 3, wide: true, placeholder: "먼저 사과하지 않는다 / 거짓말은 하지 않는다" },
      { key: "always", label: "반드시 하는 것",   tier: 2, priority: 3, wide: true, placeholder: "위험할 땐 남을 먼저 내보낸다" },
      { key: "goal",   label: "목표",            tier: 2, priority: 5, placeholder: "사라진 스승을 찾는 것" },
      { key: "fear",   label: "두려워하는 것",    tier: 2, priority: 6, placeholder: "또다시 혼자 남는 것" },
    ],
  },
  {
    id: "deep", en: "CHARACTER SHEET", kr: "정밀 · TRPG",
    fields: [
      { key: "align",  label: "성향",          tier: 3, priority: 7, options: ALIGN },
      { key: "skills", label: "숙련 기술",      tier: 3, priority: 8, wide: true, placeholder: "은신, 자물쇠 따기, 고대어 해독" },
      { key: "ideal",  label: "이상 (Ideal)",  tier: 3, priority: 6, wide: true, placeholder: "약한 쪽에 서는 것이 유일하게 옳다" },
      { key: "bondx",  label: "유대 (Bond)",   tier: 3, priority: 6, wide: true, placeholder: "길드의 막내만은 끝까지 지킨다" },
      { key: "creed",  label: "신조",          tier: 3, priority: 8, placeholder: "빚은 반드시 갚는다" },
      { key: "person", label: "소중한 사람",    tier: 3, priority: 7, placeholder: "스승 카일런" },
      { key: "place",  label: "의미 있는 장소", tier: 3, priority: 9, placeholder: "국경의 무너진 등대" },
      { key: "item",   label: "아끼는 물건",    tier: 3, priority: 8, placeholder: "이가 빠진 은제 단검" },
      { key: "gear",   label: "소지품",        tier: 3, priority: 9, wide: true, placeholder: "단검 두 자루, 해독제, 접힌 지도" },
      { key: "cond",   label: "현재 상태",      tier: 3, priority: 9, placeholder: "왼쪽 어깨에 아물지 않은 상처" },
    ],
  },
];
