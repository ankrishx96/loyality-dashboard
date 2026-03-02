"use client";

import clsx from "clsx";
import { History, Home, Package, ShoppingBag, Trophy } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const bottomNavItems = [
  { id: "home", label: "Home", icon: Home, href: "/" },
  { id: "campaigns", label: "Campaigns", icon: Trophy, href: "/campaigns" },
  { id: "orders", label: "Orders", icon: Package, href: "#", disabled: true },
  {
    id: "marketplace",
    label: "Marketplace",
    icon: ShoppingBag,
    href: "#",
    disabled: true,
  },
  { id: "history", label: "History", icon: History, href: "/history" },
];

export function BottomNav() {
  const pathname = usePathname();
  const activeId = bottomNavItems.find(
    (item) => item.href !== "#" && pathname === item.href,
  )?.id;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex flex-col bg-white border-t border-[#F0F0F0]">
      <nav
        className="flex gap-0.5 items-center justify-around p-2"
        aria-label="Bottom navigation"
      >
        {bottomNavItems.map((item) => {
          const isActive = activeId === item.id;
          const Icon = item.icon;
          const className = clsx(
            "flex flex-col items-center gap-1 rounded-2xl px-4 py-2 transition-colors",
            isActive
              ? "bg-[#EFF6FF] text-[#0D50D8]"
              : "text-[#6B7280] hover:bg-slate-100",
            item.disabled && "pointer-events-none opacity-50",
          );

          if (item.disabled) {
            return null;
            return (
              <span
                key={item.id}
                className={className}
                aria-disabled="true"
                aria-label={`${item.label} (coming soon)`}
              >
                <Icon className="size-5" strokeWidth={2} aria-hidden />
                <span className="text-[9px] font-semibold">{item.label}</span>
              </span>
            );
          }

          return (
            <Link key={item.id} href={item.href} className={className}>
              <Icon className="size-5" strokeWidth={2} aria-hidden />
              <span className="text-[9px] font-semibold">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
