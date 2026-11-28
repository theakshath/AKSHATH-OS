import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

export const metadata: Metadata = {
  title: "Akshath CH | Full-Stack Developer & AI Application Developer",
  description:
    "Full-Stack Developer, AI Application Developer, and Problem Solver building intelligent, scalable, and engaging digital experiences — from frontend interfaces to backend systems.",
  openGraph: {
    title: "Akshath CH | Full-Stack Developer & AI Application Developer",
    description:
      "Building intelligent, scalable, and engaging digital experiences — from frontend interfaces to backend systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshath CH | Full-Stack Developer & AI Application Developer",
    description:
      "Building intelligent, scalable, and engaging digital experiences — from frontend interfaces to backend systems.",
  },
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
