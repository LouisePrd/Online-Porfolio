import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import HomePage from "@/components/pages/HomePage";

export const metadata: Metadata = pageMeta(
  "fr",
  "/",
  "Louise Peridy | Développeuse créative",
  "Portfolio de Louise Peridy, développeuse créative full-stack & UI/UX : applis web, interfaces, expériences WebGL et 3D.",
);

export default function Page() {
  return <HomePage lang="fr" />;
}
