"use client";

import { loginWithPhone } from "@/api/auth";
import { Button } from "@/components/ui/button";
import { setAuth } from "@/service/auth";
import { useUser } from "@/store/features/user/useUser";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { cn } from "@/lib/utils";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MoveRight,
  Pencil,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const OTP_RESEND_SECONDS = 30;

export default function LoginFeature() {
  const [activeTab, setActiveTab] = useState<"email" | "mobile">("mobile");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [resendSeconds, setResendSeconds] = useState(OTP_RESEND_SECONDS);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { setUserAction } = useUser();

  const handleEmailTabClick = () => {
    toast.info("Email login is coming soon!");
  };

  const requestOtp = async () => {
    if (activeTab !== "mobile") {
      toast.info("Email login is coming soon!");
      return;
    }

    const value = phoneNumber.trim();
    if (!value || value.length < 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }

    setIsLoading(true);
    try {
      const response = await loginWithPhone(phoneNumber);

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

      // toast.success("OTP sent to your phone");
      setStep("otp");
      setOtp("");
      setResendSeconds(OTP_RESEND_SECONDS);
    } catch (error) {
      toast.error(getErrorFromApi(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    await requestOtp();
  };

  const handleResendOtp = async () => {
    if (resendSeconds > 0 || isLoading) {
      return;
    }

    await requestOtp();
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) {
      toast.error("Please enter the 4-digit OTP");
      return;
    }

    setIsLoading(true);
    // Mocking OTP verification to match current project state
    setTimeout(() => {
      if (otp === "1234") {
        // toast.success("Logged in successfully");
        router.push("/");
      } else {
        toast.error("Invalid OTP. Please try again.");
        setIsLoading(false);
      }
    }, 1000);
  };

  const updateOtpAtIndex = (index: number, value: string) => {
    const otpChars = otp.padEnd(4, " ").split("");
    otpChars[index] = value;
    setOtp(otpChars.join("").trimEnd());
  };

  useEffect(() => {
    if (step !== "otp" || resendSeconds <= 0) {
      return;
    }

    const intervalId = setInterval(() => {
      setResendSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [step, resendSeconds]);

  const formatTimer = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const remainingSeconds = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
  };

  return (
    <div className="flex flex-col space-y-4 h-dvh bg-white font-sans overflow-hidden">
      {/* Blue Header Section */}

      <div className="w-full h-45.25 relative overflow-hidden bg-linear-to-b from-[#003B99] to-[#0062FF]  text-white">
        <div className="z-10 mt-15 flex flex-col items-center gap-2 animate-in fade-in zoom-in duration-700">
          <img
            src="/assets/fa_logo.png"
            alt="FieldAssist"
            className="h-15 object-contain"
          />
        </div>

        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 200"
            className="w-full h-12"
            preserveAspectRatio="none"
          >
            <path
              fill="white"
              d="M0,0 C360,180 1080,180 1440,0 L1440,200 L0,200 Z"
            />
          </svg>
        </div>
      </div>

      <div className="animate-in slide-in-from-bottom-6 duration-700">
        <div className="text-center mb-7">
          <h2 className="text-sm font-medium">Welcome!</h2>
          <p className="text-[#595959] text-xs">
            Use your registered Email ID or Mobile No.
          </p>
        </div>

        <div className="bg-[#E6F0FF] p-1 rounded-md flex items-center mb-2 mx-auto w-2/3 shadow-none">
          <button
            onClick={handleEmailTabClick}
            className={cn(
              "flex-1 p-2 text-sm font-medium rounded-md transition-all duration-300 shadow-none text-[#9C9C9C] cursor-not-allowed",
              activeTab === "email" ? "bg-white" : "text-[#9C9C9C]",
            )}
          >
            Email
          </button>
          <button
            onClick={() => setActiveTab("mobile")}
            className={cn(
              "flex-1 py-2 text-sm font-medium rounded-md transition-all duration-300 shadow-0",
              activeTab === "mobile" ? "bg-white" : "text-[#9C9C9C]",
            )}
          >
            Mobile
          </button>
        </div>
      </div>

      <div className="flex-1 mx-auto w-full z-20">
        {step === "phone" ? (
          <div className="space-y-6 px-5">
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#6B6B6B]">
                Mobile number
              </label>
              <div className="flex gap-1 mt-2">
                {/* Country Code Dropdown */}
                <div className="flex items-center gap-2 border-2 border-[#E4E4E7] rounded-md px-4 py-3 h-12 bg-white">
                  <span className="text-[#71717A] font-semibold text-sm">
                    +91
                  </span>
                  <span className="text-[10px] text-[#71717A]">▼</span>
                </div>

                {/* Phone Input with Checkmark */}
                <div className="flex-1 relative">
                  <input
                    type="tel"
                    placeholder="7865748930"
                    value={phoneNumber}
                    onChange={(e) =>
                      setPhoneNumber(
                        e.target.value.replace(/\D/g, "").slice(0, 10),
                      )
                    }
                    className="w-full border-2 border-[#E4E4E7] rounded-md px-4 py-3 h-12 bg-white text-gray-900 font-medium placeholder:text-gray-200 text-sm"
                  />
                  {phoneNumber.length === 10 && (
                    <span className="flex absolute right-4 top-1/2 -translate-y-1/2 animate-in fade-in zoom-in duration-500 size-4.5 shrink-0 items-center justify-center rounded-full bg-[#0BB35A]">
                      <Check className="size-3 text-white" strokeWidth={2} />
                    </span>
                  )}
                </div>
              </div>
              <p className="text-xs text-[#595959] mt-2">
                We will send an OTP to verify your mobile number
              </p>
            </div>
          </div>
        ) : (
          <div className="animate-in slide-in-from-right-8 duration-500 px-10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-[#666666] text-xs">
                OTP sent to{" "}
                <span className="text-black font-semibold">{phoneNumber}</span>
              </span>
              <Pencil
                className="size-3"
                strokeWidth={2.5}
                onClick={() => setStep("phone")}
              />
            </div>

            <div className="flex justify-center gap-4">
              {[0, 1, 2, 3].map((i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  value={otp[i] || ""}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    if (val) {
                      updateOtpAtIndex(i, val);
                      if (i < 3)
                        (
                          e.target.nextElementSibling as HTMLInputElement
                        )?.focus();
                    } else {
                      updateOtpAtIndex(i, "");
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && !otp[i] && i > 0) {
                      (
                        e.currentTarget
                          .previousElementSibling as HTMLInputElement
                      )?.focus();
                    }
                  }}
                  className="size-14 border-b-2 border-[#85878C] text-center text-2xl font-semibold text-[#0062FF] focus:border-[#0062FF] focus:outline-none focus:ring-0"
                />
              ))}
            </div>

            <Button
              variant={"link"}
              className="text-[#666666] text-[10px] gap-1 p-0"
              disabled={isLoading || resendSeconds > 0}
              onClick={handleResendOtp}
            >
              {resendSeconds > 0 ? (
                <>
                  Resend code in
                  <span className="text-[#1B45BC] font-semibold">
                    {formatTimer(resendSeconds)}
                  </span>
                </>
              ) : (
                <span className="text-[#1B45BC] font-semibold">
                  Resend code
                </span>
              )}
            </Button>
          </div>
        )}
      </div>

      <div className="p-5 max-w-md mx-auto w-full sticky bottom-0 bg-white/90 backdrop-blur-lg">
        <Button
          onClick={step === "phone" ? handleRequestOTP : handleVerifyOTP}
          disabled={
            isLoading ||
            (step === "phone" &&
              activeTab === "mobile" &&
              phoneNumber.length < 10) ||
            (step === "otp" && otp.length < 4)
          }
          className="w-full h-12 bg-[#0062FF] text-white text-xs font-medium rounded-md shadow-xl shadow-blue-200/50 flex items-center justify-center gap-3 group transition-all duration-300 active:scale-[0.97] uppercase"
        >
          {isLoading ? (
            <Loader2 className="size-6 animate-spin" />
          ) : (
            <>
              {step === "phone" ? "Verify with OTP" : "Login"}
              <MoveRight className="size-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
