import { createContext, ReactNode } from "react";

type NetworkStatus = "online" | "offline" | "reconnected";

interface NetworkStatusContextType {
  isOnline: boolean;
  showReconnected: boolean;
  showOfflineAlertVisible: boolean;
  handleClose: () => void;
}

const NetworkStatusContext = createContext<NetworkStatusContextType | null>(
  null
);

export default NetworkStatusContext;
export type { NetworkStatus, NetworkStatusContextType };
