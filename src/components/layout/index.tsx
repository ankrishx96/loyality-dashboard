"use client";

import { BottomNav } from "@/components/layout/bottom-nav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ChangeCompany } from "@/features/change-company";
import useAuth from "@/hooks/useAuth";
import { useUser } from "@/store/features/user/useUser";
import { LogOut, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";

const ROUTES_WITHOUT_HEADER = ["/campaigns-details", "/campaigns"];

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const { user, userInitials } = useUser();
  const { handleLogout } = useAuth();
  const [companies, setCompanies] = useState<any[]>([]);
  const [popoverOpen, setPopoverOpen] = useState(false);

  const hideHeader = useMemo(
    () => ROUTES_WITHOUT_HEADER.some((route) => pathname?.startsWith(route)),
    [pathname]
  );

  const companyName = useMemo(() => {
    if (user?.companyName) return user.companyName;
    return companies.find((company) => company.id === user?.companyId)?.name;
  }, [companies, user]);

  const canUserChangeCompany = useMemo(() => {
    if (!user) return false;
    return [0, 3].includes(Number(user.portalUserRole));
  }, [user]);

  return (
    <div className="flex min-h-dvh w-full flex-col">
      {!hideHeader && (
        <header className="bg-background flex justify-between items-center px-6 py-3 sticky top-0 z-50 border-b min-w-0">
          <div className="flex items-center gap-2" />

          <div className="flex items-center gap-2">
            {user && (
              <div className="flex items-center gap-2">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-medium">{user?.name}</span>

                  <span
                    className="text-xs text-muted-foreground truncate md:max-w-full max-w-[90px] inline-block align-bottom"
                    title={companyName}
                  >
                    {companyName}
                  </span>
                </div>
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
                        {canUserChangeCompany && (
                          <ChangeCompany
                            updateCompanies={setCompanies}
                            onCompanyChange={() => setPopoverOpen(false)}
                          />
                        )}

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
              </div>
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
