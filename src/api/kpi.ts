import { PATHS } from "@/api/path";
import http from "@/service/http";
import dayjs from "dayjs";

type FetchBatchKpiParams = {
  kpiIds: string[];
  startDate?: any;
  endDate?: any;
  isQtdEnabled?: boolean;
  additionalParameters?: Record<string, any>;
};

type FetchBulkKpiParams = {
  kpiIds: string[];
  startDate?: any;
  endDate?: any;
  isQtdEnabled?: boolean;
  comparisonStartDate?: any;
  comparisonEndDate?: any;
  additionalParameters?: Record<string, any>;
};

export const fetchBatchKpis = (
  isGlobalCompany: boolean,
  {
    kpiIds,
    startDate,
    endDate,
    isQtdEnabled,
    additionalParameters = {},
  }: FetchBatchKpiParams
) => {
  let url = isGlobalCompany
    ? PATHS.KPIS.GET_KPI_IN_BATCHES_V2
    : PATHS.KPIS.GET_KPI_IN_BATCHES;

  return http.post(url, {
    kpiIds,
    startDate: dayjs(startDate).format("YYYY-MM-DD"),
    endDate: dayjs(endDate).format("YYYY-MM-DD"),
    additionalParameters,
    isQtdEnabled,
  });
};

export const fetchBulkKpiComparison = (
  isGlobalCompany: boolean,
  {
    kpiIds,
    startDate,
    endDate,
    isQtdEnabled,
    comparisonStartDate,
    comparisonEndDate,
    additionalParameters = {},
  }: FetchBulkKpiParams
) => {
  let url = isGlobalCompany
    ? PATHS.KPIS.GET_KPI_COMPARISON_V2
    : PATHS.KPIS.GET_KPI_COMPARISON;
  return http.post(url, {
    kpiIds,
    startDate,
    endDate,
    additionalParameters,
    comparisonStartDate,
    comparisonEndDate,
    isQtdEnabled,
  });
};
