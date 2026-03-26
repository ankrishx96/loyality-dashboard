"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { loginWithPhone, sendOTPToRetailer } from "@/api/auth";
import { TENANT_CONFIG } from "@/config";
import { clearAuth, getAuthTokenCookie, setAuth } from "@/service/auth";
import { useUser } from "@/store/features/user/useUser";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { Headset, Loader2Icon, Smartphone } from "lucide-react";
import { toast } from "sonner";

const OTP_LENGTH = 4;
const RESEND_COOLDOWN_SEC = 60;

export function OTPBasedLogin({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const otpInputRef = useRef<HTMLInputElement>(null);
  const [otpResponse, setOtpResponse] = useState<any>(null);

  const { setUserAction } = useUser();

  const handleRequestOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = phone.trim();
    if (!value) {
      toast.error("Please enter your phone number");
      return;
    }
    setIsLoading(true);
    try {
      const response = await loginWithPhone(phone);

      const outlets = response.data.outlets ?? [];
      const first = outlets[0];
      const userRes = {
        name: first?.shopOwnerName ?? "",
        phoneNumber: response.data.phoneNumber ?? "",
        email: first?.email ?? "",
        totalOutlets: response.data.totalOutlets ?? 0,
        outlets,
        companyId: first?.companyId ?? 0,
        companyName: first?.companyName ?? "",
        shopName: first?.shopName ?? "",
        companyLogo: first?.companyLogo ?? "",
      };

      setAuth({ token: response.data.token, user: userRes });
      setUserAction(userRes);

      // let otp = await sendOTPToRetailer({
      //   companyId: first?.companyId ?? 0,
      //   locationOwnerName: first?.shopOwnerName ?? "",
      //   locationOwnerNo: response.data.phoneNumber ?? "",
      //   locationName: first?.shopName ?? "",
      // });
      setOtpResponse(1234);
      toast.success("OTP sent to your phone");
      setTimeout(() => otpInputRef.current?.focus(), 100);
      setStep("otp");
    } catch (error) {
      toast.error(getErrorFromApi(error));
    } finally {
      setIsLoading(false);
      setResendCooldown(RESEND_COOLDOWN_SEC);
    }
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== OTP_LENGTH) {
      toast.error(`Please enter the ${OTP_LENGTH}-digit OTP`);
      return;
    }
    setIsLoading(true);
    if (otpResponse == otp) {
      // toast.success("Logged in successfully");
      router.push("/");
    } else {
      toast.error("Invalid OTP");
    }

    setIsLoading(false);
  };

  const handleResendOTP = () => {
    if (resendCooldown > 0) return;
    setResendCooldown(RESEND_COOLDOWN_SEC);
    toast.success("OTP resent");
  };

  useEffect(() => {
    if (step !== "otp" || resendCooldown <= 0) return;
    const t = setInterval(
      () => setResendCooldown((c) => Math.max(0, c - 1)),
      1000,
    );
    return () => clearInterval(t);
  }, [step, resendCooldown]);

  return (
    <form
      className={cn(
        "border border-border/50 rounded-2xl shadow-md flex flex-col gap-8",
        className,
      )}
      {...props}
    >
      {/* Header */}
      <div className="flex flex-col items-center gap-4 relative overflow-hidden text-center px-8 pt-8 md:px-10 md:pt-10">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/5">
            <Smartphone className="h-9 w-9 text-primary" />
          </div>
        </div>
        <div className="to-primary/10 pointer-events-none absolute top-0 h-52 w-full rounded-t-xl bg-linear-to-t from-transparent" />
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            {step === "phone" ? "Sign in with OTP" : "Enter verification code"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {step === "phone"
              ? "We’ll send a one-time code to your phone"
              : `We sent a ${OTP_LENGTH}-digit code to ${phone}`}
          </p>
        </div>
      </div>

      <div className="space-y-4 px-8 md:px-10">
        {step === "phone" ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="otp-login-identifier">Phone</Label>
              <Input
                id="otp-login-identifier"
                type="tel"
                placeholder="e.g. +91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11"
                autoComplete="tel"
                disabled={isLoading}
                maxLength={10}
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full h-12 text-base font-semibold bg-linear-to-b from-[#0D50D8] to-[#072A72] text-white"
              onClick={handleRequestOTP}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2Icon className="w-5 h-5 animate-spin mr-2" />
                  Sending OTP...
                </>
              ) : (
                "Send OTP"
              )}
            </Button>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <Label htmlFor="otp-login-code">Verification code</Label>
              <Input
                ref={otpInputRef}
                id="otp-login-code"
                type="text"
                inputMode="numeric"
                maxLength={OTP_LENGTH}
                placeholder="0000"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH))
                }
                className="h-12 text-center text-xl tracking-[0.5em] font-mono"
                disabled={isLoading}
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full h-12 text-base font-semibold bg-linear-to-b from-[#0D50D8] to-[#072A72] text-white"
              onClick={handleVerifyOTP}
              disabled={isLoading || otp.length !== OTP_LENGTH}
            >
              {isLoading ? (
                <>
                  <Loader2Icon className="w-5 h-5 animate-spin mr-2" />
                  Verifying...
                </>
              ) : (
                "Verify & sign in"
              )}
            </Button>
            <div className="flex items-center justify-between text-sm">
              <button
                type="button"
                onClick={() => {
                  clearAuth();
                  setStep("phone");
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                Change number
              </button>
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={resendCooldown > 0}
                className={cn(
                  "font-medium text-primary hover:underline disabled:opacity-50 disabled:pointer-events-none",
                )}
              >
                {resendCooldown > 0
                  ? `Resend in ${resendCooldown}s`
                  : "Resend OTP"}
              </button>
            </div>
          </>
        )}
      </div>

      <div className="border-t border-border/60 px-8 py-6 text-center">
        <p className="mb-2 text-sm text-muted-foreground">
          Need help signing in?
        </p>
        <a
          href={TENANT_CONFIG.branding.supportUrl}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <Headset className="h-4 w-4" />
          Contact Support
        </a>
      </div>
    </form>
  );
}
