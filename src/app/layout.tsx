import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

export const metadata: Metadata = {
  title: "Akshath CH | Holographic Developer Portfolio",
  description:
    "Creative Frontend Developer engineering high-performance interactive 3D interfaces and futuristic digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background-midnight text-typography-primary font-sans antialiased relative holo-grid-bg min-h-screen">
        <div className="holo-scanline fixed inset-0 pointer-events-none z-40" />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
