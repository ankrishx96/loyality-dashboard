const getRedirectUri = () => {
  if (typeof window !== "undefined") {
    return `${window.location.origin}/signin-oidc`;
  }

  return "https://pulse-analytics.fieldassist.io/signin-oidc";
};

export const FA_OIDC_CONFIG = {
  authority: "https://login.fieldassist.io",
  clientId: "Unify",
  redirectUri: getRedirectUri(),
  responseType: "id_token",
  scope: "openid profile email",
  // extraQueryParams: {
  //   audience: ["Unify"],
  // },
  metadata: {
    authorization_endpoint: "https://login.fieldassist.io/connect/authorize",
    token_endpoint: "https://login.fieldassist.io/connect/token",
    jwks_uri:
      "https://login.fieldassist.io/.well-known/openid-configuration/jwks",
    end_session_endpoint: "https://login.fieldassist.io/connect/endsession",
    userinfo_endpoint: "https://login.fieldassist.io/connect/userinfo",
  },
};
