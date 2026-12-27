import type { Metadata } from "next";
import CvPage from "@/components/pages/CvPage";

export const metadata: Metadata = {
  title: "CV | Louise Peridy",
  description: "CV de Louise Peridy, développeuse full-stack, produit et design. En recherche d'un CDI à partir de septembre 2027.",
  alternates: { canonical: "/cv" },
};

export default function Page() {
  return <CvPage />;
}
