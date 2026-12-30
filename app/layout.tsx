import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/geist-mono/400.css";
import "@fontsource/libre-baskerville/400.css";
import "@fontsource/libre-baskerville/400-italic.css";
import "@fontsource/raleway/300.css";
import "@fontsource/raleway/400.css";
import "@fontsource/raleway/600.css";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://netwisk.com"),
  title: "Netwisk — software that does one job brilliantly",
  description:
    "Netwisk builds, owns and runs focused software companies for people work, compliance and trust, including Disclosurely and Appraisal Software.",
  openGraph: { title: "Netwisk", url: "https://netwisk.com", siteName: "Netwisk", type: "website" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
