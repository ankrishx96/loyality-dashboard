"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useUser } from "@/store/features/user/useUser";
import dayjs from "dayjs";
import {
  Calendar,
  Camera,
  ChevronRight,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Star,
  Store,
} from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";

export const ProfileFeature = () => {
  const { user, selectedOutlet, displayName, logoutUser } = useUser();

  const outlet = selectedOutlet ?? user?.outlets?.[0];

  const { profileData } = useMemo(
    () => ({
      profileData: {
        storeName: outlet?.shopName ?? user?.shopName,
        userName: displayName ?? user?.name,
        companyName: outlet?.companyName ?? user?.companyName,
        companyLogo: outlet?.companyLogo ?? user?.companyLogo,
        tier: undefined,
        memberSince: "January 2024",
        points: "18,750",
        orders: "342",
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
    }),
    [user, outlet, displayName],
  );

  const handleLogout = async () => await logoutUser();

  return (
    <div className="min-h-screen bg-[#F9FAFB] p-4">
      <div className="bg-linear-to-b from-[#0D50D8] via-[#0B42B8] to-[#072A72] px-4 pt-6 pb-6 rounded-3xl">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <div className="relative flex size-20 items-center justify-center rounded-full bg-white shadow-md overflow-hidden">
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
                <Store className="size-10 text-[#0D50D8]" strokeWidth={1.5} />
              )}
            </div>
            <button
              type="button"
              className="absolute -bottom-0.5 -right-0.5 flex size-8 items-center justify-center rounded-full bg-[#0D50D8] text-white shadow border-2 border-white"
              aria-label="Change profile photo"
            >
              <Camera className="size-4" />
            </button>
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <h1 className="text-xl font-bold text-white truncate">
              {profileData.storeName}
            </h1>
            {profileData.companyName && (
              <p className="text-sm text-white/90 truncate">
                {profileData.companyName}
              </p>
            )}
            <p className="text-sm text-white/90">{profileData.userName}</p>
            <div className="flex flex-wrap items-center gap-2">
              {profileData?.tier && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFB020] px-2.5 py-1 text-[0.7rem] font-semibold text-white">
                  <Star className="size-3" />
                  {profileData?.tier} Tier
                </span>
              )}
              <span className="text-[0.8rem] font-light text-white/60">
                Member since {profileData.memberSince}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Loyalty metrics card - white, overlaps header (disabled look) */}
      {/* <div className="-mt-15 relative z-10">
        <Card
          className="rounded-2xl border-[#ECECEC] border shadow-xl overflow-hidden bg-slate-50/80 p-4 gap-0 opacity-60 pointer-events-none select-none"
          aria-disabled="true"
        >
          <CardContent className="p-0">
            <div className="grid grid-cols-3 divide-x divide-slate-200">
              <div className="flex flex-col items-center justify-center gap-1">
                <div className="flex size-10 items-center justify-center rounded-full bg-slate-200/80 text-slate-500 mb-2">
                  <Award className="size-5" strokeWidth={2} />
                </div>
                <div className="flex flex-col items-center justify-center">
                  <span className="text-lg font-bold text-slate-500">
                    {profileData.points}
                  </span>
                  <span className="text-xs text-slate-400">Points</span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <div className="flex size-10 items-center justify-center rounded-full bg-slate-200/80 text-slate-500 mb-2">
                  <Package className="size-5" strokeWidth={2} />
                </div>
                <div className="flex flex-col items-center justify-center">
                  <span className="text-lg font-bold text-slate-500">
                    {profileData.orders}
                  </span>
                  <span className="text-xs text-slate-400">Orders</span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <div className="flex size-10 items-center justify-center rounded-full bg-slate-200/80 text-slate-500 mb-2">
                  <Star className="size-5" strokeWidth={2} />
                </div>
                <div className="flex flex-col items-center justify-center">
                  <span className="text-lg font-bold text-slate-500">
                    {profileData.tier}
                  </span>
                  <span className="text-xs text-slate-400">Tier</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div> */}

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
                      <p className="text-sm text-[#6B7280] wrap-break-word">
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
          className="w-full text-md h-15 rounded-xl text-white bg-[#EF4444] font-semibold hover:bg-[#FEF2F2] hover:text-[#EF4444] hover:border-[#EF4444]"
        >
          <LogOut className="size-5" />
          Logout
        </Button>
      </div>
    </div>
  );
};
