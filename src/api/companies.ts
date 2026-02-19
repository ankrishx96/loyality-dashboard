import http from "@/service/http";
import { PATHS } from "./path";

export const getAllCompanies = () =>
  http.get(PATHS.COMPANIES.GET_ALL_COMPANIES);

export const changeCompany = (newCompanyId: string) =>
  http.post(PATHS.COMPANIES.CHANGE_COMPANY, { newCompanyId });

export const updateDefaultCompany = ({
  loginGuid,
  newCompanyId,
}: {
  loginGuid: string;
  newCompanyId: string;
}) =>
  http.get(
    `${PATHS.COMPANIES.UPDATE_DEFAULT_COMPANY}?loginGuid=${loginGuid}&newCompanyId=${newCompanyId}`
  );

export const getCompanySettings = () =>
  http.get(PATHS.COMPANIES.GET_COMPANY_SETTINGS);
