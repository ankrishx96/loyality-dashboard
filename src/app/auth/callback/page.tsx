"use client";

import { TENANT_CONFIG } from "@/config";
import { setAuthTokenCookie, setUserInfoCookie } from "@/service/auth";
import Lottie from "lottie-react";
import { Check, Lock, Shield } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";
import loaderAnimation from "../../../../public/assets/loader.json";

const LoadingScreen = ({ message }: { message: string }) => (
  <div className="min-h-screen bg-linear-to-br from-background via-muted/30 to-background relative overflow-hidden">
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-linear-to-br from-primary/5 to-transparent rounded-full blur-3xl" />
    </div>

    {/* Main Content */}
    <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* Logo Header */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3 bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl px-6 py-3 shadow-lg">
            <img
              src={TENANT_CONFIG.branding.logoUrl}
              alt={TENANT_CONFIG.name}
              className="h-8"
            />
            <span className="text-lg font-semibold bg-linear-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              {TENANT_CONFIG.name}
            </span>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-3xl shadow-lg overflow-hidden">
          {/* Card Header with Gradient */}
          <div className="relative bg-linear-to-br from-primary/10 via-primary/5 to-transparent p-8 border-b border-border/50">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0" />
                <Lottie
                  animationData={loaderAnimation}
                  loop={true}
                  className="w-24 h-24 relative"
                />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-center bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent mb-2">
              Welcome Back!
            </h2>
            <p className="text-center text-muted-foreground">{message}</p>
          </div>

          {/* Card Body */}
          <div className="p-8 space-y-6">
            {/* Security Features */}
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <div className="mt-0.5 p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">
                    Secure Authentication
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Your credentials are encrypted end-to-end
                  </p>
                </div>
                <div className="mt-2">
                  <div className="w-2 h-2 rounded-full bg-primary/60 animate-pulse" />
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="mt-0.5 p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">
                    Privacy Protected
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    We never store your password
                  </p>
                </div>
                <div className="mt-2">
                  <div className="w-2 h-2 rounded-full bg-primary/60 animate-pulse delay-300" />
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="mt-0.5 p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">
                    Enterprise Grade
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Trusted by organizations worldwide
                  </p>
                </div>
                <div className="mt-2">
                  <div className="w-2 h-2 rounded-full bg-primary/60 animate-pulse delay-700" />
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="pt-4">
              <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-r from-primary via-primary/80 to-primary animate-[shimmer_2s_infinite]" />
              </div>
              <p className="text-center text-xs text-muted-foreground mt-3">
                Setting up your session...
              </p>
            </div>
          </div>

          {/* Card Footer */}
          <div className="px-8 py-4 bg-muted/30 border-t border-border/50">
            <p className="text-center text-xs text-muted-foreground">
              Powered by{" "}
              <span className="font-semibold">
                FieldAssist {TENANT_CONFIG.branding.brandName}
              </span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © 2024 {TENANT_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </div>
);

/**
 * Auth Callback Page
 *
 * This page receives token and user data from the backend via URL query parameters
 * and sets them as first-party cookies. This approach avoids Chrome's third-party
 * cookie blocking that occurs when the backend tries to set cookies cross-origin.
 *
 * Flow:
 * 1. Backend exchanges app token for dashboard token
 * 2. Backend redirects here with ?token=xxx&user=yyy
 * 3. This page sets cookies in first-party context
 * 4. Redirects to /chat
 */
const AuthCallback = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [message, setMessage] = useState(
    "Please wait while we set up your session..."
  );

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get token and user from URL params
        // Note: searchParams.get() should auto-decode, but we decode again to be safe
        const tokenParam = searchParams.get("token");
        const userParam = searchParams.get("user");

        // Ensure token is properly decoded (in case of double-encoding)
        const token = tokenParam ? decodeURIComponent(tokenParam) : null;

        if (!token || !userParam) {
          setMessage("Invalid authentication data. Redirecting to login...");
          toast.error("Authentication failed: Missing credentials");
          setTimeout(() => router.push("/login"), 2000);
          return;
        }

        // Parse user data
        let user;
        try {
          user = JSON.parse(userParam);
        } catch (e) {
          setMessage("Invalid user data. Redirecting to login...");
          toast.error("Authentication failed: Invalid user data");
          setTimeout(() => router.push("/login"), 2000);
          return;
        }

        // Validate user has required fields
        if (!user.id) {
          setMessage("Invalid user data. Redirecting to login...");
          toast.error("Authentication failed: Invalid user data");
          setTimeout(() => router.push("/login"), 2000);
          return;
        }

        setMessage("Setting up your session...");

        // Set token cookie in first-party context (this is the key fix!)
        // The token cookie is set by the frontend domain itself,
        // avoiding Chrome's third-party cookie blocking
        setAuthTokenCookie(token, 1); // 1 day expiry

        // Set basic user info cookie (for middleware auth check)
        // The full user profile will be fetched by UserInitializer on page load
        setUserInfoCookie(user, 1); // 1 day expiry

        setMessage("Authentication successful! Redirecting...");

        // Small delay to ensure cookies are set before redirect
        await new Promise((resolve) => setTimeout(resolve, 100));

        // Redirect to chat page using full page reload
        // This ensures UserInitializer runs fresh and calls fetchUser() API
        // to populate the Redux store with complete user profile
        router.push("/chat");
      } catch (error) {
        console.error("Auth callback error:", error);
        setMessage("An error occurred. Redirecting to login...");
        toast.error("Authentication failed. Please try again.");
        setTimeout(() => router.push("/login"), 2000);
      }
    };

    handleCallback();
  }, [searchParams, router]);

  return <LoadingScreen message={message} />;
};

const AuthCallbackPage = () => (
  <Suspense fallback={<LoadingScreen message="Loading..." />}>
    <AuthCallback />
  </Suspense>
);

export default AuthCallbackPage;
