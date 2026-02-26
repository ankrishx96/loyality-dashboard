"use client";

import { getBalance } from "@/api/flickpoints";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useUser } from "@/store/features/user/useUser";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import {
  Award,
  Calendar,
  Camera,
  ChevronRight,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  Star,
  Store,
} from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import { toast } from "sonner";

export const ProfileFeature = () => {
  const { user, selectedOutlet, selectedOutletId, displayName, logoutUser } =
    useUser();

  const outlet = selectedOutlet ?? user?.outlets?.[0];

  const { data: balanceData, isLoading: isBalanceLoading } = useQuery({
    queryKey: ["balance", selectedOutletId],
    queryFn: async () => {
      try {
        const res = await getBalance({
          outletId: selectedOutletId!,
          companyId: selectedOutlet?.companyId ?? user?.companyId,
        });
        return res?.data;
      } catch (error: any) {
        toast.error(getErrorFromApi(error));
        return {};
      }
    },
    enabled: selectedOutletId != null,
  });

  console.log(balanceData);

  const { profileData } = useMemo(() => {
    const tier = undefined;

    return {
      profileData: {
        storeName: outlet?.shopName ?? user?.shopName,
        companyName: outlet?.companyName ?? user?.companyName,
        companyLogo: outlet?.companyLogo ?? user?.companyLogo,
        tier,
        memberSince: "January 2024",
        stats: [
          {
            label: "Points",
            value: balanceData?.data?.flickPointsBalance ?? 0,
            icon: Award,
            iconColor: "text-[#0D50D8]",
            iconBg: "bg-[#EFF6FF]",
          },
          {
            label: "Orders",
            value: "--",
            icon: Package,
            iconColor: "text-[#0BB35A]",
            iconBg: "bg-[#F0FDF4]",
          },
          {
            label: "Tier",
            value: tier,
            icon: Star,
            iconColor: "text-[#FFB020]",
            iconBg: "bg-[#FFF7ED]",
          },
        ],
        contact: [
          {
            label: "Phone",
            value: user?.phoneNumber,
            icon: Phone,
            iconColor: "text-[#0BB35A]",
            iconBg: "bg-[#F0FDF4]",
          },
          {
            label: "Email",
            value: user?.email ?? outlet?.email,
            icon: Mail,
            iconColor: "text-[#0D50D8]",
            iconBg: "bg-[#EFF6FF]",
          },
          {
            label: "Store Address",
            value: outlet?.address ?? user?.outlets?.[0]?.address,
            icon: MapPin,
            iconColor: "text-[#8B5CF6]",
            iconBg: "bg-[#F5F3FF]",
          },
          {
            label: "Enrollment Date",
            value: outlet?.enrollmentDate
              ? dayjs(outlet?.enrollmentDate).format("DD MMM YYYY")
              : "--",
            icon: Calendar,
            iconColor: "text-[#20B1FF]",
            iconBg: "bg-[#EDFFFE]",
          },
        ],
      },
    };
  }, [user, outlet, displayName, balanceData]);

  const handleLogout = async () => await logoutUser();

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-4">
      <div className="overflow-hidden relative bg-linear-to-b from-[#0D50D8] via-[#0B42B8] to-[#072A72] px-4 pt-6 pb-28 rounded-3xl">
        <div className="bg-white/5 size-23 rounded-full absolute -top-10 -right-8"></div>

        <div className="flex items-start gap-5 pt-2">
          <div className="relative shrink-0">
            <div className="relative flex size-[70px] items-center justify-center rounded-full bg-white shadow-md overflow-hidden">
              {profileData.companyLogo ? (
                <Image
                  src={profileData.companyLogo}
                  alt={profileData.companyName ?? "Company"}
                  fill
                  className="object-contain"
                  sizes="80px"
                  unoptimized
                />
              ) : (
                <Store
                  className="size-[70px] text-[#0D50D8]"
                  strokeWidth={1.5}
                />
              )}
            </div>
            <button
              type="button"
              className="absolute -bottom-1 -right-1.5 flex size-7 items-center justify-center rounded-full bg-[#0D50D8] text-white shadow border-2 border-white"
              aria-label="Change profile photo"
            >
              <Camera className="size-4" />
            </button>
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <h1 className="text-[21.19px] font-bold text-white truncate">
              {profileData.storeName}
            </h1>
            {profileData.companyName && (
              <p className="text-[12.36px] text-white/90 truncate">
                {profileData.companyName}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              {profileData?.tier && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFB020] px-2.5 py-1 text-[0.7rem] font-semibold text-white">
                  <Star className="size-3" />
                  {profileData?.tier} Tier
                </span>
              )}
              <span className="text-[10.59px] font-light text-white/60">
                Member since {profileData.memberSince}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Loyalty metrics card - config-based (disabled look) */}
      <div className="-mt-15 relative z-10">
        <Card
          className="rounded-2xl border-[#ECECEC] border shadow-xl drop-shadow-md overflow-hidden bg-slate-50 p-4 gap-0 pointer-events-none select-none"
          aria-disabled="true"
        >
          <CardContent className="p-0">
            <div
              className={`grid divide-x divide-slate-200`}
              style={{
                gridTemplateColumns: `repeat(${profileData.stats.length}, minmax(0, 1fr))`,
              }}
            >
              {profileData.stats.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex flex-col items-center justify-center gap-1"
                  >
                    <div
                      className={`flex size-10 items-center justify-center rounded-full ${item.iconBg} ${item.iconColor}`}
                    >
                      <IconComponent className="size-5" strokeWidth={2} />
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-sm font-bold text-[#072A72]">
                        {item.value ?? "--"}
                      </span>
                      <span className="text-xs font-light text-[#6B7280]">
                        {item.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contact Information */}
      <div className="mt-6 space-y-3">
        <h2 className="text-base font-bold text-[#072A72]">Account</h2>
        <Card className="rounded-2xl border-[#ECECEC] border shadow-sm overflow-hidden bg-white p-0 gap-0">
          <CardContent className="p-0">
            {profileData.contact.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={item.label}>
                  {index > 0 && <div className="border-t border-[#E5E7EB]" />}
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
                  >
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
                    >
                      <IconComponent className="size-5" strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#072A72]">
                        {item.label}
                      </p>
                      <p className="text-xs text-[#6B7280] wrap-break-word">
                        {item.value || "--"}
                      </p>
                    </div>
                    <ChevronRight className="size-5 shrink-0 text-[#9CA3AF]" />
                  </button>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Logout button */}
      <div className="mt-8">
        <Button
          variant="outline"
          onClick={handleLogout}
          className="w-full text-base h-[58px] rounded-xl text-white bg-[#EF4444] font-semibold hover:bg-[#FEF2F2] hover:text-[#EF4444] hover:border-[#EF4444]"
        >
          <LogOut className="size-5" />
          Logout
        </Button>
      </div>
    </div>
  );
};
