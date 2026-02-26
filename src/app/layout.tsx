import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import { Toaster } from "@/components/ui/sonner";
import { TENANT_CONFIG } from "@/config";
import Providers from "@/providers";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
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
      <body className={`${poppins.variable}  antialiased bg-[#f9fafb]`}>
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
