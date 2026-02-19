import Button from "@/components/common/Button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useStatus } from "@/hooks/use-status";
import { Wifi, WifiOff } from "lucide-react";
import { ReactNode } from "react";
import NetworkStatusContext from "./NetworkStatusContext";

interface NetworkStatusProviderProps {
  children: ReactNode;
}

function NetworkStatusAlert() {
  const { isOnline, showReconnected, showOfflineAlertVisible, handleClose } =
    useStatus();

  if (showReconnected) {
    return (
      <div className="fixed inset-0 z-100">
        <Alert
          variant="default"
          className="shadow-2xl w-full rounded-none bg-green-50 dark:bg-green-950/90 border-green-200 dark:border-green-800 flex items-center gap-4 py-4"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/60 mr-3">
            <Wifi className="h-6 w-6 text-green-600" />
          </div>
          <div className="flex-1">
            <AlertTitle className="text-base font-bold text-green-800 dark:text-green-200 flex items-center gap-2">
              Connection Restored
            </AlertTitle>
            <AlertDescription className="mt-1 text-green-700 dark:text-green-300 text-sm">
              <span>You&apos;re back online! Data has been refreshed.</span>
            </AlertDescription>
          </div>
        </Alert>
      </div>
    );
  }

  if (!isOnline && showOfflineAlertVisible) {
    return (
      <div className="fixed inset-0 z-100">
        <Alert
          variant="destructive"
          className="shadow-2xl w-full rounded-none bg-white dark:bg-zinc-950/90 flex items-center gap-4 py-4"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/60 mr-3">
            <WifiOff className="h-6 w-6 text-red-500" />
          </div>
          <div className="flex-1">
            <AlertTitle className="text-base font-bold text-red-700 dark:text-red-300 flex items-center gap-2">
              Connection Lost
            </AlertTitle>
            <AlertDescription className="mt-1 text-gray-700 dark:text-gray-200 text-sm">
              <span>
                You&apos;re offline. The data you see is cached and may not be
                up to date.
              </span>
            </AlertDescription>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 ml-2"
            onClick={handleClose}
            icon="x"
          >
            Close
          </Button>
        </Alert>
      </div>
    );
  }

  return null;
}

export function NetworkStatusProvider({
  children,
}: NetworkStatusProviderProps) {
  const networkStatus = useStatus();

  return (
    <NetworkStatusContext.Provider value={networkStatus}>
      <NetworkStatusAlert />
      {children}
    </NetworkStatusContext.Provider>
  );
}

export { default as NetworkStatusContext } from "./NetworkStatusContext";
export { useNetworkStatus } from "./useNetworkStatus";
