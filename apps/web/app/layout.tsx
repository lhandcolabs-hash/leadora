import type { Metadata } from "next";
import logo from "../../../assets/leadora-logo.png";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/outfit/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEADORA | Project foundation",
  icons: { icon: logo.src },
  description:
    "The project foundation for LEADORA, a business lead intelligence platform from LH & Co. Labs.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
