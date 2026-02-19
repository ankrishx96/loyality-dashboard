import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { RuntimeConfigInitializer } from "@/components/RuntimeConfigInitializer";
import { Toaster } from "@/components/ui/sonner";
import { TENANT_CONFIG } from "@/config";
import Providers from "@/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: TENANT_CONFIG.name,
  description: "Dashboard for managing and monitoring your applications.",
  icons: {
    icon: TENANT_CONFIG.branding.favicon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={
        {
          "--tenant-primary-color": TENANT_CONFIG.branding.primaryColor,
          "--tenant-secondary-color": TENANT_CONFIG.branding.secondaryColor,
        } as React.CSSProperties
      }
      suppressHydrationWarning
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#f9fafb]`}
      >
        <RuntimeConfigInitializer />
        <Providers>{children}</Providers>
        <Toaster
          position="bottom-center"
          expand={false}
          richColors
          theme="light"
        />
      </body>
    </html>
  );
}
