import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Poetsen_One } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const poetsenOne = Poetsen_One({
  variable: "--font-poetsen",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Inforisen — World's #1 SMM Panel",
  description:
    "World's best and cheapest SMM panel services provider. 4,562+ services across 12 platforms, 2.4M+ orders delivered, starting at $0.01/1K.",
  metadataBase: new URL("https://inforisen.vercel.app"),
  openGraph: {
    title: "Inforisen — World's #1 SMM Panel",
    description:
      "World's best and cheapest SMM panel services provider. 4,562+ services across 12 platforms, fast delivery, 24/7 support.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inforisen — World's #1 SMM Panel",
    description:
      "World's best and cheapest SMM panel services provider. 4,562+ services across 12 platforms.",
  },
};

const themeInit = `(() => { try { const t = localStorage.getItem('theme'); if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; } catch {} })();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geist.variable} ${geistMono.variable} ${inter.variable} ${poetsenOne.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
