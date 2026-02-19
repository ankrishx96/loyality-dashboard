import { name, version } from "../../package.json";
import { useRuntimeConfig } from "@/lib/runtime-config";

export const config = {
  appName: name,
  appVersion: version,
  appEnvironment: process.env.NEXT_APP_ENVIRONMENT || "development",
};

export function getApiEndpoint(): string {
  const runtimeConfig = useRuntimeConfig();
  return runtimeConfig.public.apiUrl;
}
