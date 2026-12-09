import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/outfit/index.css";
import "./globals.css";
import { Footer, Header } from "./components/site";
import { origin } from "./metadata";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "Page unavailable | LEADORA",
  icons: { icon: { url: "/icon.png", type: "image/png", sizes: "128x128" } },
  referrer: "no-referrer",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="/theme.js" />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
