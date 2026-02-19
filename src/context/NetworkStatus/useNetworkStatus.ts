import { useContext } from "react";
import NetworkStatusContext from "./NetworkStatusContext";

export function useNetworkStatus() {
  const context = useContext(NetworkStatusContext);
  if (!context) {
    throw new Error("useNetworkStatus must be used within a NetworkStatusProvider");
  }
  return context;
}