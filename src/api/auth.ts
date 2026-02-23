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

export const sendOTPToRetailer = ({
  companyId,
  locationOwnerName,
  locationOwnerNo,
  locationName,
}: {
  companyId: string;
  locationOwnerName: string;
  locationOwnerNo: string;
  locationName: string;
}) => {
  return http.get(PATHS.OUTLET_CREATION.SEND_OTP, {
    params: {
      companyId,
      locationOwnerName,
      locationOwnerNo,
      locationName,
    },
  });
};
