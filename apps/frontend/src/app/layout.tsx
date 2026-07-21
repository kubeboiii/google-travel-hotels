import type { Metadata } from "next";
import { fontVariables, googleSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Google Travel",
  description: "Google Travel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className={`${googleSans.className} min-h-full`}>{children}</body>
    </html>
  );
}
