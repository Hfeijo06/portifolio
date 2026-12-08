import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import MotionProvider from "./components/MotionProvider";
import { LanguageProvider } from "./lib/i18n";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://portifolio-henrique-feijos-projects.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Henrique Feijó | Desenvolvedor Full-Stack",
  description:
    "Portfólio de Henrique Feijó, desenvolvedor full-stack com React, Next.js, TypeScript, Node.js, PHP e MySQL. Sistemas completos, do banco de dados à interface, com foco em performance e acessibilidade.",
  keywords: [
    "Henrique Feijó",
    "desenvolvedor full-stack",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PHP",
    "MySQL",
    "portfólio",
  ],
  openGraph: {
    title: "Henrique Feijó | Desenvolvedor Full-Stack",
    description:
      "Portfólio de Henrique Feijó, desenvolvedor full-stack com React, Next.js, TypeScript, Node.js, PHP e MySQL.",
    url: siteUrl,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Henrique Feijó | Desenvolvedor Full-Stack",
    description:
      "Portfólio de Henrique Feijó, desenvolvedor full-stack com React, Next.js, TypeScript, Node.js, PHP e MySQL.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          <LanguageProvider>
            <MotionProvider>
              <main className="min-h-screen">{children}</main>
            </MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
