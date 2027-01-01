import RootLayout, { rootMetadata, rootViewport } from "@/lib/RootLayout";

export const metadata = rootMetadata("fr");
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="fr">{children}</RootLayout>;
}
