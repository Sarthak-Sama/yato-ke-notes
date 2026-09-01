import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { ThemeToggle } from "@/components/theme-toggle";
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var saved=localStorage.getItem('yato-notes-theme');var theme=(saved==='light'||saved==='dark')?saved:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=theme;}catch(_){document.documentElement.dataset.theme='light';}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--paper)] font-serif text-[var(--ink)] antialiased">
        <ThemeToggle />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
