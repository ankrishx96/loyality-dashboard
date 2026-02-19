import { PATHS } from "@/api/path";
import http from "@/service/http";

export const getMapData = (
  date: string,
  viewType: number,
  signal?: AbortSignal
) => {
  return http.get(PATHS.MAP.GET_MAP_DATA, {
    params: {
      Date: date,
      viewType: viewType,
    },
    signal,
  });
};

export const getUserActivity = (
  Date: string,
  userId: string,
  signal?: AbortSignal
) => {
  return http.get(PATHS.MAP.GET_USER_ACTIVITY, {
    params: {
      Date,
      userId,
    },
    signal,
  });
};

export const getMapHeatmapData = async (params: {
  kpiId: string;
  startDate: string;
  endDate: string;
  geographyLevel?: "state" | "district" | "territory";
  filters?: {
    zone?: string[];
    region?: string[];
    territory?: string[];
    userIds?: string[];
  };
  signal?: AbortSignal;
}) => {
  return http.post(
    `${PATHS.MAP.GET_MAP_DATA}/heatmap`,
    {
      kpiId: params.kpiId,
      startDate: params.startDate,
      endDate: params.endDate,
      geographyLevel: params.geographyLevel || "state",
      filters: params.filters || {},
    },
    {
      signal: params.signal,
    }
  );
};

export const getUserMarkers = async (params: {
  startDate: string;
  endDate: string;
  filters?: {
    zone?: string[];
    region?: string[];
    territory?: string[];
    userIds?: string[];
  };
  signal?: AbortSignal;
}) => {
  return http.post(
    `${PATHS.MAP.GET_MAP_DATA}/users`,
    {
      startDate: params.startDate,
      endDate: params.endDate,
      filters: params.filters || {},
    },
    {
      signal: params.signal,
    }
  );
};
