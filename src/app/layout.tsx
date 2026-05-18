import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CubeSat Control",
  description: "Live telemetry and mission status dashboard for CubeSat operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
          <div className="relative min-h-screen overflow-hidden bg-[#040913] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(36,92,178,0.26),transparent_25%),radial-gradient(circle_at_50%_42%,rgba(12,53,110,0.35),transparent_35%),radial-gradient(circle_at_15%_12%,rgba(112,163,255,0.14),transparent_14%),radial-gradient(circle_at_86%_24%,rgba(112,163,255,0.14),transparent_14%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_8%,transparent_92%,rgba(255,255,255,0.03))]" />
      <div className="absolute inset-0 opacity-45" style={{ backgroundImage: "radial-gradient(circle at 14% 22%, rgba(255,255,255,0.9) 0 1px, transparent 1.4px), radial-gradient(circle at 32% 74%, rgba(255,255,255,0.72) 0 1px, transparent 1.4px), radial-gradient(circle at 49% 19%, rgba(255,255,255,0.58) 0 1px, transparent 1.4px), radial-gradient(circle at 63% 63%, rgba(255,255,255,0.68) 0 1px, transparent 1.4px), radial-gradient(circle at 82% 41%, rgba(255,255,255,0.82) 0 1px, transparent 1.4px), radial-gradient(circle at 91% 17%, rgba(255,255,255,0.72) 0 1px, transparent 1.4px)" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,transparent_38%,rgba(3,8,18,0.66)_100%)]" />
      <Sidebar/>  {children}</div></body>
    </html>
  );
}
