import { PATHS } from "@/api/path";
import http from "@/service/http";
import dayjs from "dayjs";

const fetchSingleChartData = async ({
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
  return http.post(`${PATHS.CHARTS.GET_SINGLE_CHART_DATA}/${chartId}`, {
    startDate: dayjs(startDate).format("YYYY-MM-DD"),
    endDate: dayjs(endDate).format("YYYY-MM-DD"),
    additionalParameters,
  });
};

const fetchSingleChartThroughBatch = async (
  isGlobalCompany: boolean,
  {
    chartIds,
    startDate,
    endDate,
    additionalParameters = {},
    isQtdEnabled,
    isMtdEnabled,
  }: {
    chartIds: string[];
    startDate?: string;
    endDate?: string;
    isQtdEnabled?: boolean;
    isMtdEnabled?: boolean;
    additionalParameters?: Record<string, any>;
  }
) => {
  let url = isGlobalCompany ? PATHS.CHARTS.BATCH_V2 : PATHS.CHARTS.BATCH;
  return http.post(url, {
    chartIds,
    startDate: startDate,
    endDate: endDate,
    isQtdEnabled,
    isMtdEnabled,
    additionalParameters,
  });
};

const fetchChartOptions = async (chartId: string) => {
  return http.get(`${PATHS.CHARTS.OPTIONS}/${chartId}/options`);
};

const fetchAdvanceChartData = async ({
  isGlobalCompany,
  payload,
}: {
  isGlobalCompany: boolean;
  payload: Record<string, any>;
}) => {
  let url = isGlobalCompany
    ? PATHS.CHARTS.GET_ADVANCE_CHART_DATA_V2
    : PATHS.CHARTS.GET_ADVANCE_CHART_DATA;

  return http.post(`${url}/${payload.chartId}`, {
    ...payload,
  });
};

const fetchBatchAdvanceChartData = async ({
  isGlobalCompany,
  chartIds,
  startDate,
  endDate,
  dimension,
  metric,
  additionalParameters,
}: {
  isGlobalCompany: boolean;
  chartIds: string[];
  startDate?: string;
  endDate?: string;
  dimension?: string;
  metric?: string;
  additionalParameters?: Record<string, string>;
}) => {
  let url = isGlobalCompany
    ? PATHS.CHARTS.GET_BATCH_ADVANCE_CHART_DATA_V2
    : PATHS.CHARTS.GET_BATCH_ADVANCE_CHART_DATA;
  return http.post(url, {
    chartIds,
    startDate: dayjs(startDate).format("YYYY-MM-DD"),
    endDate: dayjs(endDate).format("YYYY-MM-DD"),
    dimension,
    metric,
    additionalParameters,
  });
};

export {
  fetchAdvanceChartData,
  fetchBatchAdvanceChartData,
  fetchChartOptions,
  fetchSingleChartData,
  fetchSingleChartThroughBatch,
};
