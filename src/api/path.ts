const USER_BASE = "/api/profile";
const AUTH_BASE = "/api/auth";
const KPIS_BASE = "/api/kpis";
const CHARTS_BASE = "/api/charts";
const FILTERS_BASE = "/api/filters";
const MAP_BASE = "/api/map-view";
const COMPANY_BASE = "/api/company";
const HEAT_MAP_BASE = "/api/heatmap";
const SETTINGS_BASE = "/api/configuration-schema";
const CONTROL_TOWER_CONFIG_BASE = "/api/control-tower-config/admin";
const API_BASE = "/api";

const DASHBOARD = {
  CARDS: `/api/pages`,
  GET_SINGLE_DASHBOARD: `/api/pages`,
};

const USER = {
  PROFILE: `${USER_BASE}/user-profile`,
};

const AUTH = {
  OPENID: `${AUTH_BASE}/openid`,
  LOGOUT: `${AUTH_BASE}/logout`,
};

const KPIS = {
  GET_KPI_IN_BATCHES: `${KPIS_BASE}/batch`,
  GET_KPI_IN_BATCHES_V2: `${KPIS_BASE}/v2/batch`,
  GET_KPI_COMPARISON: `${KPIS_BASE}/batch/comparison`,
  GET_KPI_COMPARISON_V2: `${KPIS_BASE}/v2/batch/comparison`,
};

const CHARTS = {
  GET_SINGLE_CHART_DATA: `${CHARTS_BASE}`,
  BATCH: `${CHARTS_BASE}/batch`,
  BATCH_V2: `${CHARTS_BASE}/v2/batch`,
  OPTIONS: "/api/dynamic-charts",
  GET_ADVANCE_CHART_DATA: "/api/dynamic-charts",
  GET_ADVANCE_CHART_DATA_V2: "/api/dynamic-charts/v2",
  GET_BATCH_ADVANCE_CHART_DATA: "/api/dynamic-charts/batch",
  GET_BATCH_ADVANCE_CHART_DATA_V2: "/api/dynamic-charts/v2/batch",
};

const FILTERS = {
  GET_EMPLOYEE_LIST: `${FILTERS_BASE}/userInfoUnderManager`,
  GLOBAL_FILTERS: `${FILTERS_BASE}/global-filters`,
  GLOBAL_FILTERS_V2: `${FILTERS_BASE}/v2/global-filters`,
  GLOBAL_COMPANIES: `${FILTERS_BASE}/global-companies`,
};

const MAP = {
  GET_MAP_DATA: `${MAP_BASE}/data`,
  GET_USER_ACTIVITY: `${MAP_BASE}/user-activity`,
};

const REPORTS = {
  GET_REPORTS:
    "https://fa-dashboard-apis.fieldassist.io/api/Reports/GetReports",
  GET_CUSTOM_REPORTS:
    "https://fa-dashboard-apis.fieldassist.io/api/v1.0/Retool/GetRetoolReportSubScriptions?showDeactive=ZmFsc2U%3D",
  GET_RETOOL_EMBEDDED_URL:
    "https://fa-dashboard-apis.fieldassist.io/api/v1/Retool/GetRetoolEmbedUrl",
};

const COMPANIES = {
  GET_ALL_COMPANIES: `${COMPANY_BASE}/all`,
  CHANGE_COMPANY: `${AUTH_BASE}/change-company`,
  UPDATE_DEFAULT_COMPANY: `${COMPANY_BASE}/update-default-company`,
  GET_COMPANY_SETTINGS: `/api/mobile/companySettings`,
};

const HEAT_MAP = {
  GET_USERS: `${HEAT_MAP_BASE}/user`,
  GET_HEATMAP_DATA: `${HEAT_MAP_BASE}/batch`,
  GET_USERS_V2: `${HEAT_MAP_BASE}/v2/user`,
  GET_HEATMAP_DATA_V2: `${HEAT_MAP_BASE}/v2/batch`,
};

const SETTINGS = {
  KPI: `${SETTINGS_BASE}/kpi`,
  CHART: `${SETTINGS_BASE}/chart`,
  CONTROL_TOWER_CONFIG: `${CONTROL_TOWER_CONFIG_BASE}`,
  CONFIGURATION_SCHEMA: SETTINGS_BASE,
};

const DATES = {
  DATE_RANGES: `${API_BASE}/date-ranges`,
};

export const PATHS = {
  DASHBOARD,
  USER,
  AUTH,
  KPIS,
  CHARTS,
  FILTERS,
  MAP,
  REPORTS,
  COMPANIES,
  HEAT_MAP,
  SETTINGS,
  DATES,
};
