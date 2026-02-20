"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

import { TENANT_CONFIG } from "@/config";
import useAuth from "@/hooks/useAuth";
import { getErrorFromApi } from "@/utils/helperFunctions";
import {
  ArrowRight,
  Headset,
  Loader2Icon,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [isLoading, setIsLoading] = useState(false);
  const { handleInitiateLogin } = useAuth();

  const handleFALogin = (event: any) => {
    event.preventDefault();
    try {
      setIsLoading(true);
      handleInitiateLogin();
    } catch (err) {
      toast.error(getErrorFromApi(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      className={cn(
        "border border-border/50 rounded-2xl shadow-md flex flex-col gap-8",
        className
      )}
      {...props}
    >
      {/* Header Section */}
      <div className="flex flex-col items-center gap-4 relative overflow-hidden text-center px-8 pt-8 md:px-10 md:pt-10">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/5">
            <ShieldCheck className="h-9 w-9 text-primary" />
          </div>
        </div>

        <div className="to-primary/10 pointer-events-none absolute top-0 h-52 w-full rounded-t-xl bg-linear-to-t from-transparent"></div>

        <svg
          width="520"
          height="209"
          viewBox="0 0 520 209"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-x-0 top-0"
        >
          <line
            x1="26.25"
            y1="1.07096e-08"
            x2="26.25"
            y2="94.7007"
            stroke="url(#paint0_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="45.25"
            y1="1.07096e-08"
            x2="45.25"
            y2="109.92"
            stroke="url(#paint1_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="65.25"
            y1="1.07096e-08"
            x2="65.25"
            y2="130.213"
            stroke="url(#paint2_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="84.25"
            y1="1.07096e-08"
            x2="84.25"
            y2="130.213"
            stroke="url(#paint3_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="104.25"
            y1="1.07096e-08"
            x2="104.25"
            y2="145.433"
            stroke="url(#paint4_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="123.25"
            y1="1.07096e-08"
            x2="123.25"
            y2="172.49"
            stroke="url(#paint5_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="143.25"
            y1="1.07096e-08"
            x2="143.25"
            y2="172.49"
            stroke="url(#paint6_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="163.25"
            y1="1.07096e-08"
            x2="163.25"
            y2="172.49"
            stroke="url(#paint7_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="182.25"
            y1="1.07096e-08"
            x2="182.25"
            y2="145.433"
            stroke="url(#paint8_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="202.25"
            y1="1.07096e-08"
            x2="202.25"
            y2="130.213"
            stroke="url(#paint9_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="221.25"
            y1="1.07096e-08"
            x2="221.25"
            y2="130.213"
            stroke="url(#paint10_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="241.25"
            y1="1.07096e-08"
            x2="241.25"
            y2="109.92"
            stroke="url(#paint11_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="260.25"
            y1="1.07096e-08"
            x2="260.25"
            y2="94.7007"
            stroke="url(#paint12_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="279.25"
            y1="1.07096e-08"
            x2="279.25"
            y2="109.92"
            stroke="url(#paint13_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="299.25"
            y1="1.07096e-08"
            x2="299.25"
            y2="130.213"
            stroke="url(#paint14_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="318.25"
            y1="1.07096e-08"
            x2="318.25"
            y2="130.213"
            stroke="url(#paint15_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="338.25"
            y1="1.07096e-08"
            x2="338.25"
            y2="145.433"
            stroke="url(#paint16_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="357.25"
            y1="1.07096e-08"
            x2="357.25"
            y2="172.49"
            stroke="url(#paint17_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="377.25"
            y1="1.07096e-08"
            x2="377.25"
            y2="172.49"
            stroke="url(#paint18_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="397.25"
            y1="1.07096e-08"
            x2="397.25"
            y2="172.49"
            stroke="url(#paint19_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="416.25"
            y1="1.07096e-08"
            x2="416.25"
            y2="145.433"
            stroke="url(#paint20_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="436.25"
            y1="1.07096e-08"
            x2="436.25"
            y2="130.213"
            stroke="url(#paint21_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="455.25"
            y1="1.07096e-08"
            x2="455.25"
            y2="130.213"
            stroke="url(#paint22_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="475.25"
            y1="1.07096e-08"
            x2="475.25"
            y2="109.92"
            stroke="url(#paint23_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <line
            x1="494.25"
            y1="1.07096e-08"
            x2="494.25"
            y2="94.7007"
            stroke="url(#paint24_linear_20485_40176)"
            strokeOpacity="0.1"
            strokeWidth="0.5"
          ></line>
          <defs>
            <linearGradient
              id="paint0_linear_20485_40176"
              x1="25.5"
              y1="-2.14191e-08"
              x2="25.5"
              y2="94.7007"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint1_linear_20485_40176"
              x1="44.5"
              y1="-2.14191e-08"
              x2="44.5"
              y2="109.92"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint2_linear_20485_40176"
              x1="64.5"
              y1="-2.14191e-08"
              x2="64.5"
              y2="130.213"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint3_linear_20485_40176"
              x1="83.5"
              y1="-2.14191e-08"
              x2="83.5"
              y2="130.213"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint4_linear_20485_40176"
              x1="103.5"
              y1="-2.14191e-08"
              x2="103.5"
              y2="145.433"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint5_linear_20485_40176"
              x1="122.5"
              y1="-2.14191e-08"
              x2="122.5"
              y2="172.49"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint6_linear_20485_40176"
              x1="142.5"
              y1="-2.14191e-08"
              x2="142.5"
              y2="172.49"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint7_linear_20485_40176"
              x1="162.5"
              y1="-2.14191e-08"
              x2="162.5"
              y2="172.49"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint8_linear_20485_40176"
              x1="181.5"
              y1="-2.14191e-08"
              x2="181.5"
              y2="145.433"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint9_linear_20485_40176"
              x1="201.5"
              y1="-2.14191e-08"
              x2="201.5"
              y2="130.213"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint10_linear_20485_40176"
              x1="220.5"
              y1="-2.14191e-08"
              x2="220.5"
              y2="130.213"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint11_linear_20485_40176"
              x1="240.5"
              y1="-2.14191e-08"
              x2="240.5"
              y2="109.92"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint12_linear_20485_40176"
              x1="259.5"
              y1="-2.14191e-08"
              x2="259.5"
              y2="94.7007"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint13_linear_20485_40176"
              x1="278.5"
              y1="-2.14191e-08"
              x2="278.5"
              y2="109.92"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint14_linear_20485_40176"
              x1="298.5"
              y1="-2.14191e-08"
              x2="298.5"
              y2="130.213"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint15_linear_20485_40176"
              x1="317.5"
              y1="-2.14191e-08"
              x2="317.5"
              y2="130.213"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint16_linear_20485_40176"
              x1="337.5"
              y1="-2.14191e-08"
              x2="337.5"
              y2="145.433"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint17_linear_20485_40176"
              x1="356.5"
              y1="-2.14191e-08"
              x2="356.5"
              y2="172.49"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint18_linear_20485_40176"
              x1="376.5"
              y1="-2.14191e-08"
              x2="376.5"
              y2="172.49"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint19_linear_20485_40176"
              x1="396.5"
              y1="-2.14191e-08"
              x2="396.5"
              y2="172.49"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint20_linear_20485_40176"
              x1="415.5"
              y1="-2.14191e-08"
              x2="415.5"
              y2="145.433"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint21_linear_20485_40176"
              x1="435.5"
              y1="-2.14191e-08"
              x2="435.5"
              y2="130.213"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint22_linear_20485_40176"
              x1="454.5"
              y1="-2.14191e-08"
              x2="454.5"
              y2="130.213"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint23_linear_20485_40176"
              x1="474.5"
              y1="-2.14191e-08"
              x2="474.5"
              y2="109.92"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
            <linearGradient
              id="paint24_linear_20485_40176"
              x1="493.5"
              y1="-2.14191e-08"
              x2="493.5"
              y2="94.7007"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)"></stop>
              <stop offset="1" stopColor="var(--primary-foreground)"></stop>
            </linearGradient>
          </defs>
        </svg>

        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome back
          </h1>
          <p className="text-sm text-muted-foreground">
            Sign in to continue to your dashboard
          </p>
        </div>
      </div>

      {/* Sign In Button Section */}
      <div className="space-y-4 px-8 md:px-10">
        <Button
          type="submit"
          size="lg"
          className="w-full relative overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-300 h-12 text-base font-semibold"
          onClick={handleFALogin}
          disabled={isLoading}
        >
          <div className="absolute inset-0 bg-linear-to-r from-primary via-primary to-primary/90 transition-all duration-300 group-hover:scale-105" />
          <span className="relative flex items-center justify-center gap-2">
            {isLoading ? (
              <>
                <Loader2Icon className="w-5 h-5 animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <span>Sign In with FA Identity</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </span>
        </Button>

        {/* Features List */}

        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          {[
            "Secure enterprise authentication",
            "Single sign-on enabled",
            "Role-based access control",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary/70" />
              <span>{item}</span>
            </div>
          ))}
        </div>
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

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SEC = 60;

export function OTPBasedLogin({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const otpInputRef = useRef<HTMLInputElement>(null);

  const handleRequestOTP = (e: React.FormEvent) => {
    e.preventDefault();
    const value = phoneOrEmail.trim();
    if (!value) {
      toast.error("Please enter your phone number or email");
      return;
    }
    setIsLoading(true);
    // TODO: Call your send-OTP API here
    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
      setResendCooldown(RESEND_COOLDOWN_SEC);
      toast.success("OTP sent to your phone/email");
      setTimeout(() => otpInputRef.current?.focus(), 100);
    }, 800);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== OTP_LENGTH) {
      toast.error(`Please enter the ${OTP_LENGTH}-digit OTP`);
      return;
    }
    setIsLoading(true);
    // TODO: Call your verify-OTP API here, then redirect or set session
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Logged in successfully");
    }, 800);
  };

  const handleResendOTP = () => {
    if (resendCooldown > 0) return;
    setResendCooldown(RESEND_COOLDOWN_SEC);
    // TODO: Call send-OTP API again
    toast.success("OTP resent");
  };

  useEffect(() => {
    if (step !== "otp" || resendCooldown <= 0) return;
    const t = setInterval(
      () => setResendCooldown((c) => Math.max(0, c - 1)),
      1000
    );
    return () => clearInterval(t);
  }, [step, resendCooldown]);

  return (
    <form
      className={cn(
        "border border-border/50 rounded-2xl shadow-md flex flex-col gap-8",
        className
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
              ? "We’ll send a one-time code to your phone or email"
              : `We sent a ${OTP_LENGTH}-digit code to ${phoneOrEmail}`}
          </p>
        </div>
      </div>

      <div className="space-y-4 px-8 md:px-10">
        {step === "phone" ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="otp-login-identifier">Phone or email</Label>
              <Input
                id="otp-login-identifier"
                type="text"
                placeholder="e.g. +1 234 567 8900 or you@example.com"
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                className="h-11"
                autoComplete="tel email"
                disabled={isLoading}
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full h-12 text-base font-semibold"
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
                placeholder="000000"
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
              className="w-full h-12 text-base font-semibold"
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
                onClick={() => setStep("phone")}
                className="text-muted-foreground hover:text-foreground"
              >
                Change number / email
              </button>
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={resendCooldown > 0}
                className={cn(
                  "font-medium text-primary hover:underline disabled:opacity-50 disabled:pointer-events-none"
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
