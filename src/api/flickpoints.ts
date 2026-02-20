import http from "@/service/http";
import { PATHS } from "./path";

export const getBalance = ({
  outletId,
  companyId,
}: {
  outletId: number;
  companyId: number | undefined;
}) => {
  return http.post(PATHS.FLICKPOINTS.BALANCE, {
    outletId,
    companyId,
  });
};
