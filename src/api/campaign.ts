import { PATHS } from "@/api/path";
import http from "@/service/http";

export const fetchCampaignRules = ({
  outletId,
  companyId,
}: {
  outletId: number;
  companyId: number | undefined;
}) => {
  return http.post(PATHS.CAMPAIGNS.RULES, {
    outletId,
    companyId,
  });
};

export const fetchCampaignDetails = ({
  outletId,
  companyId,
  ruleId,
}: {
  outletId: number;
  companyId: number | undefined;
  ruleId: string;
}) => {
  return http.post(PATHS.CAMPAIGNS.DETAILS, {
    outletId,
    companyId,
    ruleId,
  });
};

export const fetchCampaignActiveSummary = ({
  outletId,
  companyId,
  ruleId,
}: {
  outletId: number;
  companyId: number | undefined;
  ruleId: string;
}) => {
  return http.post(PATHS.CAMPAIGNS.ACTIVE_SUMMARY, {
    outletId,
    companyId,
    ruleId,
  });
};

export const fetchCampaignActiveSummaryYearly = ({
  outletId,
  companyId,
  ruleId,
}: {
  outletId: number;
  companyId: number | undefined;
  ruleId: string;
}) => {
  return http.post(PATHS.CAMPAIGNS.ACTIVE_SUMMARY_YEARLY, {
    outletId,
    companyId,
    ruleId,
  });
};
