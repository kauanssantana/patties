import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // TEMPORÁRIO (PRÉVIA): bloqueia indexação via HTTP header na prévia da Vercel;
  // remover esta regra de headers ao publicar no domínio oficial.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
