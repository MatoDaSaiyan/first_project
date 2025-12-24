import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "First Project",
  description: "My first Next.js project with Bun",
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

