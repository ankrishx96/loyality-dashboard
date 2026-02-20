import http from "@/service/http";
import { PATHS } from "./path";

export const loginWithPhone = (phone: string) => {
  return http.post(PATHS.AUTH.DIRECT_LOGIN, {
    PhoneNumber: phone,
  });
};

export const logoutApi = () => {
  return http.post(PATHS.AUTH.LOGOUT);
};
