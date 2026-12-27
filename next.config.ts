import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  // 태그 이름 그대로(/v0.8.0) 들어와도 버전 페이지(/0.8.0)로 보냅니다.
  async redirects() {
    return [
      { source: "/v:version(\\d[^/]*)", destination: "/:version", permanent: true },
      { source: "/en/v:version(\\d[^/]*)", destination: "/en/:version", permanent: true },
    ];
  },
};

export default nextConfig;
