import type { Metadata, Viewport } from "next";
import { Baloo_Da_2, Geist, Geist_Mono, Hind_Siliguri, Tinos } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import { Providers } from "@/components/Providers";
import SiteHeader from "@/components/SiteHeader";
import { withBasePath } from "@/lib/asset";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-bengali-body",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const balooDa2 = Baloo_Da_2({
  variable: "--font-bengali-display",
  subsets: ["bengali", "latin"],
  preload: false,
});

const tinos = Tinos({
  variable: "--font-tinos",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "IITDU Proyash — BSSE Question Bank",
    template: "%s | IITDU Proyash",
  },
  description:
    "Previous year semester final and midterm questions for BSSE students at the Institute of Information Technology (IIT), University of Dhaka.",
  icons: {
    icon: [{ url: withBasePath("/favicon-32x32.png"), sizes: "32x32", type: "image/png" }],
    apple: [{ url: withBasePath("/apple-touch-icon.png"), sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8ede4" },
    { media: "(prefers-color-scheme: dark)", color: "#07120D" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${hindSiliguri.variable} ${balooDa2.variable} ${tinos.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground selection:bg-accent/30">
        <Providers>
          <SiteHeader />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
            {children}
          </main>
          <footer className="print:hidden border-t border-border py-6 text-center text-xs text-muted-foreground">
            <span>
              IITDU Proyash · Previous Year Questions for BSSE, Institute of Information Technology, DU
            </span>
            <span className="mx-2">·</span>
            <a
              href="https://github.com/bikramroyutsa/iitdu-proyash"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-2 hover:text-accent"
            >
              GitHub
            </a>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
