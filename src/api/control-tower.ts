import http from "@/service/http";
import { PATHS } from "./path";

export const fetchDashboardCards = () => http.get(PATHS.DASHBOARD.CARDS);

export const fetchSingleDashboard = (dashboardId: string) =>
  http.get(`${PATHS.DASHBOARD.GET_SINGLE_DASHBOARD}/${dashboardId}`);

export const getDateRanges = (date: string) =>
  http.get(PATHS.DATES.DATE_RANGES, { params: { date } });
