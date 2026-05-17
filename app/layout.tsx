import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider, themeScript } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { brand } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL("https://phibrain.studio"),
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s · ${brand.name}`,
  },
  description: brand.promise,
  keywords: [
    "PhiBrain",
    "web development",
    "mobile apps",
    "branding",
    "UI/UX",
    "cybersecurity",
    "digital transformation",
  ],
  openGraph: {
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.promise,
    type: "website",
  },
  icons: { icon: "/phibrain-logo.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#070B16" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Web fonts loaded at runtime in the browser (display=swap),
            with a robust system stack fallback in globals.css. This is
            never fetched at build time, so the build works offline. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700;800&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
