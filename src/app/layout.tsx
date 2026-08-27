import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "캐릭터 작성 시트",
  description:
    "캐릭터 시트를 채우면 AI 캐릭터챗용 프롬프트를 전문과 압축본으로 만들어 줍니다. 입력한 내용은 브라우저에만 저장됩니다.",
  applicationName: "캐릭터 작성 시트",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "캐릭터 작성 시트" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#241A12",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
