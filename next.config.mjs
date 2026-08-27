/** @type {import('next').NextConfig} */
const nextConfig = {
  // 서버가 필요 없는 앱입니다. out/ 에 정적 파일로만 빌드합니다.
  // 무료 정적 호스팅과 Capacitor 앱 패키징 양쪽에 그대로 쓰입니다.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
