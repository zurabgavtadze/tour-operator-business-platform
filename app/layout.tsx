import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tour Operator Business Platform",
  description:
    "A sanitized public frontend showcase for a production-inspired tour operator platform."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
