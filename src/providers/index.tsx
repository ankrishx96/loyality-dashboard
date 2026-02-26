"use client";

import { NetworkStatusProvider } from "@/context/NetworkStatus";
import { ReactNode } from "react";
import QueryProvider from "./QueryProvider";
import ReduxProvider from "./ReduxProvider";
import UserProvider from "./UserProvider";
import { ThemeProvider } from "./ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
interface ProvidersProps {
  children: ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipProvider>
        <QueryProvider>
          <NetworkStatusProvider>
            <ReduxProvider>
              <UserProvider>{children}</UserProvider>
            </ReduxProvider>
          </NetworkStatusProvider>
        </QueryProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
};

export default Providers;
