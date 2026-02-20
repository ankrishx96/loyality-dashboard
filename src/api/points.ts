import http from "@/service/http";
import { PATHS } from "./path";

export const getPointsHistory = ({
  outletId,
  companyId,
}: {
  outletId: number;
  companyId: number | undefined;
}) => {
  return http.post(PATHS.POINTS.HISTORY, {
    outletId,
    companyId,
  });
};

export const getRecentTransactions = ({
  outletId,
  companyId,
}: {
  outletId: number;
  companyId: number | undefined;
}) => {
  return http.post(PATHS.POINTS.RECENT_TRANSACTIONS, {
    outletId,
    companyId,
  });
};
