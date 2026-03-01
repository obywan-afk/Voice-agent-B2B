import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Everlast Voice Agent",
  description: "Everlast B2B voice-agent application."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
