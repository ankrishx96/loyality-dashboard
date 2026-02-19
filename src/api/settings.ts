import { PATHS } from "@/api/path";
import http from "@/service/http";

// KPI APIs

export const getKpiList = () => http.get(`${PATHS.SETTINGS.KPI}/list`);

export const getKpiSchema = () => {
  return http.get(PATHS.SETTINGS.KPI);
};

export const getKpiData = (id: string) =>
  http.get(`${PATHS.SETTINGS.KPI}/${id}`);

export const createKpi = (data: Record<string, any>) => {
  return http.post(PATHS.SETTINGS.KPI, data);
};

export const updateKpi = (id: string, data: Record<string, any>) => {
  return http.put(`${PATHS.SETTINGS.KPI}/${id}`, data);
};

export const deleteKpi = (id: string) => {
  return http.delete(`${PATHS.SETTINGS.KPI}/${id}`);
};

// Charts APIs

export const getChartList = () => http.get(`${PATHS.SETTINGS.CHART}/list`);

export const getChartSchema = () => {
  return http.get(PATHS.SETTINGS.CHART);
};

export const getChartsData = (id: string) =>
  http.get(`${PATHS.SETTINGS.CHART}/${id}`);

export const createChart = (data: Record<string, any>) => {
  return http.post(PATHS.SETTINGS.CHART, data);
};

export const updateChart = (id: string, data: Record<string, any>) => {
  return http.put(`${PATHS.SETTINGS.CHART}/${id}`, data);
};

export const deleteChart = (id: string) => {
  return http.delete(`${PATHS.SETTINGS.CHART}/${id}`);
};

// Control Tower Config APIs

export const getControlTowerConfigList = () =>
  http.get(`${PATHS.SETTINGS.CONTROL_TOWER_CONFIG}/list`);

export const getControlTowerConfig = (id: string) => {
  return http.get(`${PATHS.SETTINGS.CONTROL_TOWER_CONFIG}/${id}`);
};

export const createControlTowerConfig = (data: Record<string, any>) =>
  http.post(PATHS.SETTINGS.CONTROL_TOWER_CONFIG, data);

export const updateControlTowerConfig = (
  id: string,
  data: Record<string, any>
) => {
  return http.put(`${PATHS.SETTINGS.CONTROL_TOWER_CONFIG}/${id}`, data);
};

export const deleteControlTowerConfig = (id: string) => {
  return http.delete(`${PATHS.SETTINGS.CONTROL_TOWER_CONFIG}/${id}`);
};

export const cloneControlTowerConfig = (payload: Record<string, any>) => {
  return http.post(`${PATHS.SETTINGS.CONTROL_TOWER_CONFIG}/copy`, payload);
};

// Dynamic Charts APIs

export const getDynamicChartsList = () =>
  http.get(`${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/dynamic-charts`);

export const getDynamicChartsSchema = () =>
  http.get(`${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/dynamic-chart`);

export const getDynamicChartsData = (id: string) =>
  http.get(`${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/dynamic-chart/${id}`);

export const createDynamicChart = (data: Record<string, any>) => {
  return http.post(
    `${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/dynamic-chart`,
    data
  );
};

export const updateDynamicChart = (id: string, data: Record<string, any>) => {
  return http.put(
    `${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/dynamic-chart/${id}`,
    data
  );
};

export const deleteDynamicChart = (id: string) => {
  return http.delete(
    `${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/dynamic-chart/${id}`
  );
};

// Composite Charts APIs

export const getCompositeChartsList = () =>
  http.get(`${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/composite-charts`);

export const getCompositeChartsSchema = () =>
  http.get(`${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/composite-chart`);

export const getCompositeChartsData = (id: string) =>
  http.get(`${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/composite-chart/${id}`);

export const createCompositeChart = (data: Record<string, any>) => {
  return http.post(
    `${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/composite-chart`,
    data
  );
};

export const updateCompositeChart = (id: string, data: Record<string, any>) => {
  return http.put(
    `${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/composite-chart/${id}`,
    data
  );
};

export const deleteCompositeChart = (id: string) => {
  return http.delete(
    `${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/composite-chart/${id}`
  );
};

export const getDynamicChartMetrics = (chartId: string) => {
  return http.get(
    `${PATHS.SETTINGS.CONFIGURATION_SCHEMA}/dynamic-chart/${chartId}/metrics`
  );
};