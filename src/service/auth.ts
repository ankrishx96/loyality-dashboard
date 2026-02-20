import { FaUser } from "@/store/features/user/types";
import cookieHelper from "@/utils/cookieHelper";
import localStorageHelper from "@/utils/localStorageHelper";

// Getters

export const getAuthTokenCookie = () => {
  return cookieHelper.getCookie("fa_token");
};

export const getUserInfoCookie = () => {
  const userCookie = cookieHelper.getCookie("fa_user");
  if (!userCookie) return null;

  try {
    const parsedUser = JSON.parse(userCookie);
    return parsedUser?.phoneNumber ? parsedUser : null;
  } catch {
    return null;
  }
};

// Setters

export const setAuthTokenCookie = (token: string, duration = 1) => {
  cookieHelper.setCookie("fa_token", token, duration);
};

export const setUserInfoCookie = (user: any, duration = 1) => {
  cookieHelper.setCookie("fa_user", JSON.stringify(user), duration);
};

// Cleaners

export const clearAuthTokenCookie = () => {
  cookieHelper.deleteCookie("fa_token");
};

export const clearUserInfoCookie = () => {
  cookieHelper.deleteCookie("fa_user");
};

// Auth Helpers

export const setAuth = ({ token, user }: { token: string; user: FaUser }) => {
  setAuthTokenCookie(token);
  setUserInfoCookie(user);
};

export const clearAuth = () => {
  const tourCompleted = localStorageHelper.getItem("onboarding_complete");

  localStorageHelper.clearAll();
  sessionStorage.clear();
  cookieHelper.deleteAllCookies();

  if (tourCompleted !== null) {
    localStorageHelper.setItem("onboarding_complete", tourCompleted);
  }
};

export const redirectToLogin = () => {
  if (typeof window !== "undefined") {
    // Clear browser cache for the current domain
    if ("caches" in window) {
      caches.keys().then((names) => {
        names.forEach((name) => caches.delete(name));
      });
    }

    // Use window.location.replace to prevent back button access
    window.location.replace("/login");
  }
};
