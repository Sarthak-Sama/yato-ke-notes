import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yato's Notes",
  description: "Yato's Notes",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
