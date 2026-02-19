import http from "@/service/http";
import { PATHS } from "./path";

export const loginWithOpenId = (idToken: string) => {
  return http.post(PATHS.AUTH.OPENID, {
    idToken,
  });
};

export const logoutApi = () => {
  return http.post(PATHS.AUTH.LOGOUT);
};
