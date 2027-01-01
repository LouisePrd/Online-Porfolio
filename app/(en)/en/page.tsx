import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import HomePage from "@/components/pages/HomePage";

export const metadata: Metadata = pageMeta(
  "en",
  "/",
  "Louise Peridy | Full-stack developer, product & design",
  "Portfolio of Louise Peridy, a full-stack developer with a product and design focus: scoping, UI/UX, front-end and back-end. Available for a permanent role from September 2027.",
);

export default function Page() {
  return <HomePage lang="en" year={new Date().getFullYear()} />;
}
