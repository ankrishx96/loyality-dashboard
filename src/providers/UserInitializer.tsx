"use client";

import FullScreenLoader from "@/components/full-screen-loader";
import { getAuthTokenCookie } from "@/service/auth";
import { useCompany } from "@/store/features/company/useCompany";
import { useUser } from "@/store/features/user/useUser";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

interface UserInitializerProps {
  children: ReactNode;
}

// Routes that should skip user initialization (auth callback pages)
const SKIP_INIT_ROUTES = ["/auth/callback", "/signin-oidc"];

export const UserInitializer = ({ children }: UserInitializerProps) => {
  const { fetchUser } = useUser();
  const { fetchCompany } = useCompany();
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  // Skip initialization for auth callback routes
  const shouldSkipInit = SKIP_INIT_ROUTES.some((route) =>
    pathname?.startsWith(route)
  );

  useEffect(() => {
    // Skip initialization for auth callback routes
    if (shouldSkipInit) {
      setLoading(false);
      return;
    }

    const token = getAuthTokenCookie();
    if (!token) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        await fetchUser();
        fetchCompany();
      } finally {
        setLoading(false);
      }
    })();
  }, [fetchUser, shouldSkipInit]);

  if (loading) {
    return <FullScreenLoader />;
  }

  return <>{children}</>;
};

export default UserInitializer;
