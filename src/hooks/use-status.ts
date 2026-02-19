import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

interface UseStatusReturn {
  isOnline: boolean;
  showReconnected: boolean;
  showOfflineAlertVisible: boolean;
  handleClose: () => void;
}

export function useStatus(): UseStatusReturn {
  const queryClient = useQueryClient();

  const [isOnline, setIsOnline] = useState<boolean>(() => {
    return typeof window !== "undefined" ? navigator.onLine : true;
  });

  const [showReconnected, setShowReconnected] = useState<boolean>(false);
  const [showOfflineAlertVisible, setShowOfflineAlertVisible] =
    useState<boolean>(true);

  const revalidateQueries = () => {
    queryClient.invalidateQueries();
  };

  const handleClose = () => {
    if (showReconnected) {
      setShowReconnected(false);
    } else if (showOfflineAlertVisible && isOnline === false) {
      setShowOfflineAlertVisible(false);
    }
  };

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowReconnected(true);
      setTimeout(() => setShowReconnected(false), 2000);
      setTimeout(revalidateQueries, 2000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowReconnected(false);
      setShowOfflineAlertVisible(true);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return {
    isOnline,
    showReconnected,
    showOfflineAlertVisible,
    handleClose,
  };
}
