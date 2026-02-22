"use client";

import { BottomNav } from "@/components/layout/bottom-nav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUser } from "@/store/features/user/useUser";
import { Sparkles, Store, User } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

const ROUTES_WITHOUT_HEADER = ["/campaigns-details", "/campaigns", "/history"];

const PROGRAM_OPTIONS = [
  { value: "flickpoints", label: "FlickPoints", sublabel: "By Fieldassist" },
];

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();
  const {
    user,
    userInitials,
    outlets,
    selectedOutletId,
    selectedOutlet,
    setSelectedOutletId,
  } = useUser();

  const hideHeader = useMemo(
    () => ROUTES_WITHOUT_HEADER.some((route) => pathname?.startsWith(route)),
    [pathname]
  );

  const redirectToProfile = () => {
    router.push("/profile");
  };

  return (
    <div className="flex min-h-dvh w-full flex-col">
      {!hideHeader && (
        <header className="bg-background flex justify-between items-center px-6 py-3 border-b min-w-0">
          <div className="flex items-center gap-2">
            {selectedOutlet?.companyLogo ?? user?.companyLogo ? (
              <div className="relative size-8 rounded-lg overflow-hidden shrink-0">
                <Image
                  src={selectedOutlet?.companyLogo ?? user?.companyLogo ?? ""}
                  alt={
                    selectedOutlet?.companyName ??
                    user?.companyName ??
                    "Company logo"
                  }
                  fill
                  className="object-contain"
                  sizes="45px"
                  unoptimized
                />
              </div>
            ) : (
              <div className="bg-linear-to-b from-[#FEA90F] to-[#ED8302] p-1 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                <div className="bg-white/20 rounded-xl p-2 flex items-center justify-center">
                  <Sparkles className="text-white size-4" />
                </div>
              </div>
            )}

            <Select
              value={selectedOutletId != null ? String(selectedOutletId) : ""}
              onValueChange={(value) =>
                setSelectedOutletId(value ? Number(value) : null)
              }
            >
              <SelectTrigger className="w-auto min-w-[100px] border-none gap-2 px-0 pt-0.5 items-start bg-transparent shadow-none focus:ring-0 focus:ring-offset-0 hover:bg-slate-50">
                <div className="flex flex-col items-start text-left">
                  <span className="text-[#072A72] font-semibold text-sm leading-tight">
                    {selectedOutlet?.companyName ??
                      selectedOutlet?.shopName ??
                      "Select company"}
                  </span>
                  <span className="text-xs text-[#6B7280] leading-tight">
                    By Fieldassist
                  </span>
                </div>
              </SelectTrigger>
              <SelectContent>
                {outlets.map((outlet) => (
                  <SelectItem
                    key={outlet.outletId}
                    value={String(outlet.outletId)}
                  >
                    <span className="truncate block">
                      {outlet.companyName ?? outlet.shopName}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 min-w-0">
            {user && (
              <Avatar
                className="size-9 cursor-pointer hover:ring-2 hover:ring-primary hover:ring-offset-2 transition-all"
                onClick={redirectToProfile}
              >
                <AvatarFallback className="bg-linear-to-b from-[#0D50D8] to-[#072A72] text-primary-foreground font-bold">
                  {userInitials ? (
                    userInitials
                  ) : (
                    <User className="size-5 text-white" aria-hidden />
                  )}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        </header>
      )}

      <main className="flex-1 w-full min-w-0 overflow-x-hidden pb-20">
        {children}
      </main>

      <BottomNav />
    </div>
  );
};
