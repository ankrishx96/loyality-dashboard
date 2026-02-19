import { PATHS } from "@/api/path";
import http from "@/service/http";

export const fetchGlobalFilters = (
  isGlobalCompany: boolean,
  payload?: Record<string, any>,
) => {
  if (isGlobalCompany) {
    return http.post(PATHS.FILTERS.GLOBAL_FILTERS_V2, payload);
  }
  return http.get(PATHS.FILTERS.GLOBAL_FILTERS);
};

export const fetchGlobalCompanies = () =>
  http.get(PATHS.FILTERS.GLOBAL_COMPANIES);
