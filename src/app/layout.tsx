import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Yato's Notes",
    template: "%s · Yato's Notes",
  },
  description: "Field notes on building, learning, and paying attention.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f2eddf] font-serif text-[#292d29] antialiased selection:bg-[#a5ad8b]/40">
        {children}
      </body>
    </html>
  );
}
