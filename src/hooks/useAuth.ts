import { loginWithOpenId } from "@/api/auth";
import { setAuthTokenCookie } from "@/service/auth";
import { useCompany } from "@/store/features/company/useCompany";
import { useUser } from "@/store/features/user/useUser";
import { FA_OIDC_CONFIG } from "@/utils/fa-login-config";
import { generateRandomString } from "@/utils/helperFunctions";
import localStorageHelper from "@/utils/localStorageHelper";
import Base64 from "crypto-js/enc-base64";
import sha256 from "crypto-js/sha256";
const useAuth = () => {
  const { fetchUser, logoutUser } = useUser();
  const { fetchCompany } = useCompany();

  const base64UrlEncode = (buffer: any) => {
    return buffer
      .toString(Base64)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=/g, "");
  };

  const handleInitiateLogin = () => {
    const { authority, clientId, redirectUri, responseType, scope } =
      FA_OIDC_CONFIG;

    // Generate state and nonce
    const state = generateRandomString(32);
    const nonce = generateRandomString(32);

    // Generate code challenge for PKCE
    const codeVerifier = generateRandomString(64);
    const codeChallenge = base64UrlEncode(sha256(codeVerifier));

    // Store values for later validation
    localStorageHelper.setItem("fa_oidc_state", state);
    localStorageHelper.setItem("fa_oidc_nonce", nonce);
    localStorageHelper.setItem("fa_oidc_code_verifier", codeVerifier);

    // Build the authorization URL parameters
    const params = new URLSearchParams({
      client_id: clientId,
      scope: scope,
      response_type: responseType,
      redirect_uri: redirectUri,
      state: state,
      nonce: nonce,
      code_challenge: codeChallenge,
      code_challenge_method: "S256",
    });

    // Add any extra parameters
    // if (extraQueryParams) {
    //   Object.entries(extraQueryParams).forEach(([key, value]) => {
    //     if (Array.isArray(value)) {
    //       value.forEach((val) => params.append(key, val));
    //     } else {
    //       params.append(key, value as string);
    //     }
    //   });
    // }

    // Create and navigate to the login URL
    const loginUrl = `${authority}/account/login?returnUrl=${encodeURIComponent(
      `/connect/authorize/login?${params.toString()}`
    )}`;

    window.location.href = loginUrl;
  };

  const handleFaCallback = async (idToken: string) => {
    try {
      const result = await loginWithOpenId(idToken);
      const { token } = result?.data;

      setAuthTokenCookie(token);

      await fetchUser();
      fetchCompany();

      return { success: true };
    } catch (error: any) {
      console.error("FA login error:", error);
      return {
        success: false,
        error: error.response?.data?.message || "Login failed",
      };
    }
  };

  const handleLogout = async () => await logoutUser();

  return {
    handleInitiateLogin,
    handleFaCallback,
    handleLogout,
  };
};

export default useAuth;
