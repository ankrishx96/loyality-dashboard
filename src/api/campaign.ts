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

export const fetchCampaignActivitySummary = ({
  outletId,
  companyId,
}: {
  outletId: number;
  companyId: number | undefined;
}) => {
  return http.post(PATHS.CAMPAIGNS.ACTIVITY_SUMMARY, {
    outletId,
    companyId,
  });
};
