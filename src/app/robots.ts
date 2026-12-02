import type { MetadataRoute } from "next";

// TEMPORÁRIO (PRÉVIA): bloqueia indexação enquanto o site estiver como prévia na Vercel;
// remover ou ajustar para allow: "/" no lançamento no domínio oficial.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
