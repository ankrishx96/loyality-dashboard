"use client";

import { TENANT_CONFIG } from "@/config";
import useAuth from "@/hooks/useAuth";
import { getErrorFromApi } from "@/utils/helperFunctions";
import dayjs from "dayjs";
import Lottie from "lottie-react";
import { Check, Lock, Shield } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";
import loaderAnimation from "../../../public/assets/loader.json";

const LoadingScreen = () => (
  <div className="min-h-screen bg-linear-to-br from-background via-muted/30 to-background relative overflow-hidden">
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-linear-to-br from-primary/5 to-transparent rounded-full blur-3xl" />
    </div>

    {/* Main Content */}
    <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-lg">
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
            <p className="text-center text-muted-foreground">
              Please wait while we securely authenticate your session
            </p>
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
                Verifying authentication...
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
            © {dayjs().year()} {TENANT_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const SignInOIDC = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { handleFaCallback } = useAuth();
  const searchParams = useSearchParams();

  const handleSignIn = async () => {
    try {
      setIsLoading(true);

      const code = searchParams.get("code");
      const hashFragment = window.location.hash
        ? window.location.hash.substring(1)
        : "";

      if (hashFragment) {
        console.log("Detected FA Identity callback with hash fragment");
        const params = new URLSearchParams(hashFragment);

        // Check for errors
        if (params.get("error")) {
          throw new Error(
            `${params.get("error")}: ${
              params.get("error_description") || "Unknown error"
            }`
          );
        }

        // Get id_token
        const idToken = params.get("id_token");
        if (!idToken) {
          throw new Error("No ID token found in response");
        }

        const result = await handleFaCallback(idToken);

        if (result.success) {
          router.push("/");
          return;
        }

        if (!code) {
          throw new Error("No authorization code received");
        }
      }
    } catch (err) {
      toast.error(getErrorFromApi(err));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleSignIn();
  }, []);

  return isLoading ? <LoadingScreen /> : null;
};

const SignInOIDCPage = () => (
  <Suspense>
    <SignInOIDC />
  </Suspense>
);

export default SignInOIDCPage;
