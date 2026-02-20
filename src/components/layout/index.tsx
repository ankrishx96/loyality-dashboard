"use client";

import { BottomNav } from "@/components/layout/bottom-nav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUser } from "@/store/features/user/useUser";
import { LogOut, Sparkles, Store, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";

const ROUTES_WITHOUT_HEADER = ["/campaigns-details", "/campaigns", "/history"];

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const {
    user,
    userInitials,
    logoutUser,
    outlets,
    selectedOutletId,
    selectedOutlet,
    setSelectedOutletId,
  } = useUser();
  const [popoverOpen, setPopoverOpen] = useState(false);

  const hideHeader = useMemo(
    () => ROUTES_WITHOUT_HEADER.some((route) => pathname?.startsWith(route)),
    [pathname]
  );

  const handleLogout = async () => await logoutUser();

  return (
    <div className="flex min-h-dvh w-full flex-col">
      {!hideHeader && (
        <header className="bg-background flex justify-between items-center px-6 py-3 border-b min-w-0">
          <div className="flex items-center gap-2">
            <div className="bg-linear-to-b from-[#FEA90F] to-[#ED8302] p-1 rounded-xl flex items-center justify-center">
              <div className="bg-white/20 rounded-xl p-2 flex items-center justify-center">
                <Sparkles className="text-white size-4" />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-[#072A72] font-semibold">FlickPoints</span>
              <span className="text-xs text-[#6B7280]">By Fieldassist</span>
            </div>
          </div>

          <div className="flex items-center gap-2 min-w-0">
            {outlets.length > 0 && (
              <Select
                value={selectedOutletId != null ? String(selectedOutletId) : ""}
                onValueChange={(value) =>
                  setSelectedOutletId(value ? Number(value) : null)
                }
              >
                <SelectTrigger
                  className="w-[180px] max-w-[50vw] border-[#E1E6F0] text-[#072A72] font-medium"
                  size="default"
                >
                  <Store className="size-4 shrink-0 text-[#6B7280]" />
                  <SelectValue placeholder="Select outlet">
                    {selectedOutlet?.shopName ?? "Select outlet"}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {outlets.map((outlet) => (
                    <SelectItem
                      key={outlet.outletId}
                      value={String(outlet.outletId)}
                    >
                      {outlet.shopName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {user && (
              <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                <PopoverTrigger asChild>
                  <button className="focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-full">
                    <Avatar className="size-9 cursor-pointer hover:ring-2 hover:ring-primary hover:ring-offset-2 transition-all ">
                      <AvatarFallback className="bg-linear-to-b from-[#0D50D8] to-[#072A72] text-primary-foreground font-bold">
                        {userInitials}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-56 p-0" align="end">
                  <div className="flex flex-col">
                    <div className="px-4 py-3 border-b">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div className="flex flex-col">
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-2 space-y-2">
                      <Button
                        variant="ghost"
                        onClick={handleLogout}
                        className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </Button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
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
