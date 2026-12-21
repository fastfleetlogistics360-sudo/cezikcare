import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CEZIK CARE | Care feels different when it’s closer.",
  description: "Thoughtful home healthcare and care coordination in Lagos, Nigeria.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.example"),
  openGraph: { title: "CEZIK CARE", description: "Care feels different when it’s closer.", type: "website" },
  twitter: { card: "summary_large_image", title: "CEZIK CARE", description: "Care feels different when it’s closer." }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
