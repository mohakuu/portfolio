import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 検索ページはリクエスト時に content/ を読むので、デプロイ時に Markdown を同梱する
  outputFileTracingIncludes: {
    "/blog/search": ["./content/**/*"],
  },
};

export default nextConfig;
