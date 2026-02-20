"use client";

import FullScreenLoader from "@/components/full-screen-loader";
import { getUserInfoCookie } from "@/service/auth";
import { useUser } from "@/store/features/user/useUser";

import { ReactNode, useEffect, useState } from "react";

interface UserInitializerProps {
  children: ReactNode;
}

export const UserProvider = ({ children }: UserInitializerProps) => {
  const { setUserAction } = useUser();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const user = getUserInfoCookie();
        console.log(user);
        if (user) {
          setUserAction(user);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [setUserAction]);

  if (loading) {
    return <FullScreenLoader />;
  }

  return <>{children}</>;
};

export default UserProvider;
