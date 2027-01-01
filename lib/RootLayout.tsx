import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import type { Lang } from "@/content/site";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "@/app/globals.css";

/**
 * One root layout per language, so the server sends the right <html lang>
 * (app/(fr)/layout.tsx and app/(en)/layout.tsx).
 */
export function rootMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME }],
    title: lang === "fr" ? "Louise Peridy | Développeuse full-stack, produit & design" : "Louise Peridy | Full-stack developer, product & design",
    description:
      lang === "fr"
        ? "Portfolio de Louise Peridy, développeuse full-stack orientée produit et design."
        : "Portfolio of Louise Peridy, a full-stack developer with a product and design focus.",
    icons: { icon: "/imgs/props/memoji.png" },
  };
}

export const rootViewport: Viewport = { themeColor: "#fafaf7" };

export default function RootLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
