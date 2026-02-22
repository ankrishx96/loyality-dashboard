import { name, version } from "../../package.json";

export const config = {
  appName: name,
  appVersion: version,
  appEnvironment: process.env.NEXT_APP_ENVIRONMENT || "development",
  apiEndpoint:
    process.env.NEXT_PUBLIC_API_URL || "https://loyalty-api.fieldassist.io",
};
