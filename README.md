# 캐릭터 작성 시트

AI 캐릭터챗에 쓸 **내 캐릭터 프롬프트**를 만드는 도구입니다. 시트를 채우면
붙여넣을 수 있는 텍스트를 **전문**과 **압축본** 두 벌로 만들어 줍니다.

서버도 계정도 없습니다. 입력한 내용은 브라우저의 `localStorage` 에만 저장되며
어디로도 전송되지 않습니다. 방문 통계용으로 Vercel Analytics 만 붙어 있고,
이것은 페이지 조회 정보만 수집합니다 — 시트에 적은 내용은 보내지 않습니다.

## 구성

세 등급의 시트가 있고, 아래 등급의 항목을 모두 포함합니다.

| 등급 | 이름 | 내용 |
|---|---|---|
| I | 약전 | 이름, 종족, 나이, 컨셉, 말투, 시작 상황 |
| II | 상세전 | 외모 · 성격 · 배경 · 관계 · 행동 원칙 |
| III | 정밀전 | 능력치 6종, 성향, 이상 · 유대, 소중한 사람 · 장소 · 물건, 소지품 |

**압축본**은 캐릭터챗 플랫폼의 프로필 글자 수 제한에 맞추기 위한 것입니다.
지정한 글자 수를 넘으면 각 항목에 매겨진 우선순위에 따라 낮은 쪽부터 덜어냅니다.
우선순위는 `src/lib/fields.ts` 의 `priority` 값입니다 (낮을수록 먼저 살아남음).

관계 항목의 `{{char}}` 는 상대역 AI 캐릭터를 가리킵니다. 이 시트는 내가 연기하는
캐릭터를 쓰는 곳이므로, 나를 가리키는 `{{user}}` 는 쓰지 않습니다.

## 개발

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # out/ 에 정적 파일 생성
npm run preview  # out/ 을 로컬에서 확인
```

## 배포

`next.config.mjs` 에 `output: "export"` 가 켜져 있어 빌드 결과가 `out/` 에
정적 파일로만 떨어집니다. 서버가 필요 없으므로 GitHub Pages, Cloudflare Pages,
Netlify 등 무료 정적 호스팅에 `out/` 을 그대로 올리면 됩니다.

도메인 루트가 아니라 하위 경로(`example.github.io/character-sheet/`)에 올린다면
폰트 주소가 `/fonts/...` 로 절대 경로이므로 `next.config.mjs` 에
`basePath: "/character-sheet"` 를 추가해야 합니다.

## 휴대폰 앱으로 감쌀 때

정적 export 이므로 Capacitor 로 그대로 포장할 수 있습니다.

```bash
npm install -D @capacitor/cli
npm install @capacitor/core @capacitor/android @capacitor/ios
npx cap init "캐릭터 작성 시트" com.example.charactersheet --web-dir=out
npm run build
npx cap add android      # 또는 ios
npx cap sync
npx cap open android
```

폰트는 자체 호스팅되어 있어 오프라인에서도 글꼴이 깨지지 않습니다.

## 폰트

Cinzel · 고운바탕 · 나눔고딕코딩 을 `public/fonts/` 에 woff2 로 두고
`src/app/fonts.css` 의 `@font-face` 로 불러옵니다 (190개 · 3.5MB).
Google 이 한글을 유니코드 구간별로 잘라 두었기 때문에 파일 수가 많지만,
웹에서는 실제로 쓰인 글자의 조각만 내려받습니다.

실제로 쓰는 굵기만 담았습니다 — Cinzel 500·700, 고운바탕 400, 나눔고딕코딩 400.

다시 받아야 할 때는 아래를 실행하면 `public/fonts/` 와 `src/app/fonts.css` 가
함께 갱신됩니다. `fonts.css` 는 생성물이므로 직접 고치지 마세요.

```bash
bash scripts/fetch-fonts.sh
```

## 방문 통계

`src/app/layout.tsx` 에 `@vercel/analytics` 의 `<Analytics />` 가 들어 있습니다.
페이지 조회 수만 집계하며 시트 내용은 다루지 않습니다.

실제 집계는 **Vercel 에 배포하고 프로젝트에서 Analytics 를 켰을 때만** 동작합니다.
GitHub Pages 등 다른 곳에 올리면 `/_vercel/insights/script.js` 요청이 404 로 끝나며,
동작에는 지장이 없지만 콘솔에 오류가 남습니다. 필요 없으면 `layout.tsx` 에서
`import` 한 줄과 `<Analytics />` 한 줄만 지우면 됩니다.

## 구조

```
src/
  app/
    layout.tsx      문서 뼈대, 폰트, 메타데이터
    page.tsx        진입점
    globals.css     양피지 두루마리 디자인 전부
  components/
    CharacterSheet.tsx  상태와 화면 조립
    Field.tsx           입력 한 칸 (텍스트 · 서술 · 선택)
    Abilities.tsx       능력치 6종
    Output.tsx          출력 상자와 복사 단추
    Toast.tsx           알림
  lib/
    fields.ts       모든 항목 정의 — 여기만 고치면 시트가 바뀝니다
    build.ts        시트를 프롬프트 텍스트로 조립
    storage.ts      localStorage 읽기 · 쓰기
    types.ts        타입
```

항목을 더하거나 빼려면 `src/lib/fields.ts` 의 `GROUPS` 만 고치면 됩니다.
화면과 출력 양쪽이 그 정의를 따라 자동으로 바뀝니다.
