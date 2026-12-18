import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deepak Kumar | Aspiring Full Stack Developer",
  description: "Portfolio of Deepak Kumar, a B.Tech student building web apps with HTML, CSS, JavaScript, Python and Flask.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var savedTheme = localStorage.getItem("portfolio-theme");
                  var savedColor = localStorage.getItem("portfolio-color");
                  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                  var color = ["emerald", "blue", "violet", "rose"].includes(savedColor) ? savedColor : "emerald";
                  document.documentElement.dataset.theme = savedTheme || (prefersDark ? "dark" : "light");
                  document.documentElement.dataset.color = color;
                } catch (_) {}
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
