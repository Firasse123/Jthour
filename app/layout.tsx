import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jthour · Invest in your roots",
  description: "Community microlending pitch by Firas Guizani and Youssef Gargouri.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#211915" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
