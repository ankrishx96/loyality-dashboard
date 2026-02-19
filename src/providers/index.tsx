"use client";

import { NetworkStatusProvider } from "@/context/NetworkStatus";
import { ReactNode } from "react";
import QueryProvider from "./QueryProvider";
import ReduxProvider from "./ReduxProvider";
import { ThemeProvider } from "./ThemeProvider";
import UserInitializer from "./UserInitializer";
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
      <QueryProvider>
        <NetworkStatusProvider>
          <ReduxProvider>
            <UserInitializer>{children}</UserInitializer>
          </ReduxProvider>
        </NetworkStatusProvider>
      </QueryProvider>
    </ThemeProvider>
  );
};

export default Providers;
