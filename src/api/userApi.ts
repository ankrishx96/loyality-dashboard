import { PATHS } from "@/api/path";
import http from "@/service/http";

export const fetchUser = () => http.get(PATHS.USER.PROFILE);
