const AUTH_BASE = "/api/v1/auth";
const FLICKPOINTS_BASE = "/api/v1/flickpoints";
const POINTS_BASE = "/api/v1/points";
const CAMPAIGNS_BASE = "/api/v1/campaign";
const OUTLET_CREATION_BASE = "/api/OutletCreationOTP";

const AUTH = {
  DIRECT_LOGIN: `${AUTH_BASE}/direct-login`,
  LOGOUT: `${AUTH_BASE}/logout`,
};

const FLICKPOINTS = {
  BALANCE: `${FLICKPOINTS_BASE}/balance`,
};

const POINTS = {
  HISTORY: `${POINTS_BASE}/history`,
  RECENT_TRANSACTIONS: `${POINTS_BASE}/recent`,
};

const CAMPAIGNS = {
  RULES: `${CAMPAIGNS_BASE}/rules`,
  DETAILS: `${CAMPAIGNS_BASE}/details`,
  ACTIVE_SUMMARY: `${CAMPAIGNS_BASE}/active-summary`,
  ACTIVE_SUMMARY_YEARLY: `${CAMPAIGNS_BASE}/active-summary-yearly`,
};

const OUTLET_CREATION = {
  SEND_OTP: `${OUTLET_CREATION_BASE}/sendOTPToRetailer`,
};

export const PATHS = {
  AUTH,
  FLICKPOINTS,
  POINTS,
  CAMPAIGNS,
  OUTLET_CREATION,
};
