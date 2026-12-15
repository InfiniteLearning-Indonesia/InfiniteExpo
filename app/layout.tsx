import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./exhibition.css";
import { ThemeProvider } from "@/components/theme-provider";
import { siteUrl } from "@/lib/exhibition";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "InfiniteExpo — Pameran Capstone", template: "%s | InfiniteExpo" },
  description: "Jelajahi karya capstone Infinite Learning Indonesia, dari game dan aplikasi hingga eksperimen AI.",
  keywords: ["Infinite Learning", "Exhibition", "Capstone Project", "Web Development", "AI", "Mobile Dev", "Game Dev"],
  authors: [{ name: "Infinite Learning Indonesia" }],
  icons: { icon: "/favicon.ico", apple: "/image.png" },
  openGraph: { siteName: "InfiniteExpo", locale: "id_ID", type: "website" },
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} dark h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
