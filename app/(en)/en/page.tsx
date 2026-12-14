import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import HomePage from "@/components/pages/HomePage";

export const metadata: Metadata = pageMeta(
  "en",
  "/",
  "Louise Peridy | Creative developer",
  "Portfolio of Louise Peridy, a creative full-stack & UI/UX developer: web apps, interfaces, WebGL and 3D experiences.",
);

export default function Page() {
  return <HomePage lang="en" />;
}
