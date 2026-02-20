"use client";

import { NetworkStatusProvider } from "@/context/NetworkStatus";
import { ReactNode } from "react";
import QueryProvider from "./QueryProvider";
import ReduxProvider from "./ReduxProvider";
import UserProvider from "./UserProvider";
import { ThemeProvider } from "./ThemeProvider";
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
            <UserProvider>{children}</UserProvider>
          </ReduxProvider>
        </NetworkStatusProvider>
      </QueryProvider>
    </ThemeProvider>
  );
};

export default Providers;
