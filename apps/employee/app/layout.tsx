import { Geist_Mono, Inter } from "next/font/google";

import "@workspace/ui/globals.css";
import { cn } from "@workspace/ui/lib/utils";
import { ConvexQueryCacheProvider } from "convex-helpers/react/cache/provider";
import type { Metadata } from "next";
import Providers from "@/components/providers";
import { ConvexClientProvider } from "@/components/providers/convex-client-provider";
import { siteConfig } from "@/config/site";
import { getToken } from "@/lib/auth-server";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  authors: [
    {
      name: "Lecon",
      url: "https://founder.rathon-rw.com",
    },
  ],
  creator: "Lecon",
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    description: siteConfig.description,
    images: [
      {
        alt: siteConfig.name,
        height: 630,
        url: `${siteConfig.ogImage}`,
        width: 1200,
      },
    ],
    locale: "en_US",
    siteName: siteConfig.name,
    title: siteConfig.name,
    type: "website",
  },
  title: {
    default: `${siteConfig.name}`,
    template: `%s - ${siteConfig.name}`,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@lecon",
    description: siteConfig.description,
    images: [`${siteConfig.ogImage}`],
    title: `${siteConfig.name}`,
  },
};
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const token = await getToken();
  return (
    <html
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <Providers>
          <ConvexClientProvider initialToken={token}>
            <ConvexQueryCacheProvider>{children}</ConvexQueryCacheProvider>
          </ConvexClientProvider>
        </Providers>
      </body>
    </html>
  );
}
