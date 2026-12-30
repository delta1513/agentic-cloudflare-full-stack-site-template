import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Full-stack NextJS + Cloudflare Workers template",
  description: "A template for deploying full-stack NextJS apps to Cloudflare Workers with vinext.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
