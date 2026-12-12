import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReadmeForge - GitHub profile README generator",
  description:
    "Generate clean, structured GitHub profile README.md files from your projects, stack, and experience.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('readmeforge-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var mode = stored === 'light' || stored === 'dark' ? stored : 'system';
    var isDark = mode === 'dark' || (mode === 'system' && prefersDark);
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
