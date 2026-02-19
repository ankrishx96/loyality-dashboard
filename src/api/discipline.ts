import { PATHS } from "@/api/path";
import http from "@/service/http";
import dayjs from "dayjs";

type FetchBulkKpiParams = {
  kpiIds: string[];
  startDate?: any;
  endDate?: any;
  comparisonStartDate?: any;
  comparisonEndDate?: any;
  additionalParameters?: Record<string, string>;
};

export const fetchBulkKpi = ({
  kpiIds,
  startDate,
  endDate,
  additionalParameters,
}: FetchBulkKpiParams) => {
  return http.post(PATHS.KPIS.GET_KPI_IN_BATCHES, {
    kpiIds,
    startDate: dayjs(startDate).format("YYYY-MM-DD"),
    endDate: dayjs(endDate).format("YYYY-MM-DD"),
    additionalParameters,
  });
};

export const fetchSingleChartData = async ({
  chartId,
  startDate,
  endDate,
  additionalParameters = {},
}: {
  chartId: string;
  startDate?: string;
  endDate?: string;
  additionalParameters?: Record<string, string>;
}) => {
  return http.post(PATHS.CHARTS.BATCH, {
    chartIds: [chartId],
    startDate: dayjs(startDate).format("YYYY-MM-DD"),
    endDate: dayjs(endDate).format("YYYY-MM-DD"),
    additionalParameters,
  });
};

export const fetchEmployees = async ({
  startDate = "2025-09-10",
  endDate = "2025-09-10",
}: {
  startDate?: string;
  endDate?: string;
}) => {
  return http.get(PATHS.FILTERS.GET_EMPLOYEE_LIST, {
    params: {
      startDate,
      endDate,
    },
  });
};
