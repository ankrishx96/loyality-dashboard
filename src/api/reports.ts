import { PATHS } from "@/api/path";
import http from "@/service/http";

export const getReports = () => http.get(PATHS.REPORTS.GET_REPORTS);

export const getCustomReports = () =>
  http.get(PATHS.REPORTS.GET_CUSTOM_REPORTS);

export const getRetoolEmbeddedUrl = ({
  landingPageUuid,
  token,
  reportName,
  positionCodeLevel,
  positionCodeIds,
}: {
  landingPageUuid: string;
  token: string;
  reportName: string;
  positionCodeLevel: number;
  positionCodeIds: string[];
}) => {
  return http.post(PATHS.REPORTS.GET_RETOOL_EMBEDDED_URL, {
    landingPageUuid,
    token,
    reportName,
    positionCodeLevel,
    positionCodeIds,
  });
};
