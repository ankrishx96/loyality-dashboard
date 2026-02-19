import http from "@/service/http";
import { PATHS } from "./path";

export const getUsers = ({
  isGlobalCompany,
  startDate,
  endDate,
  additionalParameters = {},
  signal,
}: {
  isGlobalCompany?: boolean;
  startDate: string;
  endDate: string;
  additionalParameters: Record<string, string>;
  signal?: AbortSignal;
}) => {
  const url = isGlobalCompany ? PATHS.HEAT_MAP.GET_USERS_V2 : PATHS.HEAT_MAP.GET_USERS;
  
  return http.post(
    url,
    {
      startDate,
      endDate,
      additionalParameters,
    },
    { signal }
  );
};

export const getHeatmapData = ({
  isGlobalCompany,
  startDate,
  endDate,
  additionalParameters = {},
  chartIds,
  signal,
}: {
  isGlobalCompany?: boolean;
  startDate: string;
  endDate: string;
  additionalParameters: Record<string, string>;
  chartIds: string[];
  signal?: AbortSignal;
}) => {
  const url = isGlobalCompany ? PATHS.HEAT_MAP.GET_HEATMAP_DATA_V2 : PATHS.HEAT_MAP.GET_HEATMAP_DATA;
  
  return http.post(
    url,
    {
      startDate,
      endDate,
      additionalParameters,
      chartIds,
    },
    { signal }
  );
};
