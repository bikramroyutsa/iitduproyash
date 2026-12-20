import type { Metadata, Viewport } from "next";
import { Geist_Mono, Tinos } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import { Providers } from "@/components/Providers";
import SiteHeader from "@/components/SiteHeader";

const tinos = Tinos({
  variable: "--font-tinos",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "IIT Proyash — BSSE Question Bank",
    template: "%s | IIT Proyash",
  },
  description:
    "Previous year semester final and midterm questions for BSSE students at the Institute of Information Technology (IIT), University of Dhaka.",
  icons: {
    icon: [{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
      className={`${tinos.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground selection:bg-accent/30">
        <Providers>
          <SiteHeader />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
            {children}
          </main>
          <footer className="print:hidden border-t border-border py-6 text-center text-xs text-muted-foreground">
            IIT Proyash · Previous Year Questions for BSSE, Institute of Information Technology, DU
          </footer>
        </Providers>
      </body>
    </html>
  );
}
