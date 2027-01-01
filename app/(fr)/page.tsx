import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import HomePage from "@/components/pages/HomePage";

export const metadata: Metadata = pageMeta(
  "fr",
  "/",
  "Louise Peridy | Développeuse full-stack, produit & design",
  "Portfolio de Louise Peridy, développeuse full-stack orientée produit et design : cadrage, UI/UX, front-end et back-end. Disponible en CDI à partir de septembre 2027.",
);

export default function Page() {
  return <HomePage lang="fr" year={new Date().getFullYear()} />;
}
