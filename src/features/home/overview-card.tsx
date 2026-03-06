import { getBalance } from "@/api/flickpoints";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@/store/features/user/useUser";
import { formatNumber } from "@/utils/common";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import {
  ChevronRight,
  CircleStar,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { toast } from "sonner";

export const OverviewCard = () => {
  const router = useRouter();

  const { user, selectedOutlet, selectedOutletId } = useUser();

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

  const {
    totalPoints,
    status,
    statusPercentage,
    pointSummary,
    activeCampaignsCount,
  } = useMemo(() => {
    return {
      totalPoints: formatNumber(balanceData?.data?.flickPointsBalance ?? 0),
      status:
        balanceData?.data?.percentageChange == 0
          ? "stable"
          : balanceData?.data?.percentageChange > 0
            ? "up"
            : "down",
      statusPercentage: `${balanceData?.data?.percentageChange ?? 0}%`,
      pointSummary: [
        {
          label: "Lifetime Earning",
          value: formatNumber(balanceData?.data?.totalPointsEarned ?? 0),
        },
        {
          label: "Points in Process",
          value: formatNumber(balanceData?.data?.pointsInProcess ?? 0),
        },
        {
          label: "Potential Earning",
          value: formatNumber(balanceData?.data?.potentialEarnings ?? 0),
        },
      ],
      // couponsSummary: [
      //   {
      //     label: "Coupons Available",
      //     value: formatNumber(3),
      //   },
      //   {
      //     label: "Coupons in Process",
      //     value: formatNumber(2),
      //   },
      // ],
      activeCampaignsCount: formatNumber(
        balanceData?.data?.activeCampaignsCount ?? 0,
      ),
    };
  }, [balanceData]);

  return (
    <Card className="overflow-hidden relative rounded-3xl border-0 text-white shadow-lg gap-0 p-6 bg-linear-to-b from-[#0D50D8] via-[#0B42B8] to-[#072A72]">
      <div className="bg-white/5 size-38 rounded-full absolute -top-19 -right-19"></div>
      <div className="bg-white/5 size-33 rounded-full absolute -bottom-20 -left-20"></div>

      <CardHeader className="space-y-0 p-0 gap-0">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center text-amber-400">
            <svg
              width="20"
              height="20"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.74181 10.0256L9.89017 11.6514C10.045 11.7547 10.1998 11.7579 10.3547 11.6611C10.5095 11.5643 10.5547 11.4256 10.4902 11.245L9.67727 8.5547L11.7869 7.04505C11.9417 6.92892 11.9869 6.78376 11.9224 6.60957C11.8579 6.43538 11.7353 6.34829 11.5547 6.34829H8.9805L8.10955 3.52252C8.04503 3.34188 7.92245 3.25156 7.74181 3.25156C7.56117 3.25156 7.43859 3.34188 7.37408 3.52252L6.50312 6.34829H3.92897C3.74833 6.34829 3.62575 6.43538 3.56123 6.60957C3.49672 6.78376 3.54188 6.92892 3.69672 7.04505L5.80636 8.5547L4.99347 11.245C4.92895 11.4256 4.97411 11.5643 5.12895 11.6611C5.28379 11.7579 5.43862 11.7547 5.59346 11.6514L7.74181 10.0256ZM7.74181 15.4836C6.67086 15.4836 5.66443 15.2804 4.72251 14.874C3.78059 14.4675 2.96124 13.9159 2.26448 13.2191C1.56772 12.5224 1.01611 11.703 0.609668 10.7611C0.203223 9.8192 0 8.81276 0 7.74181C0 6.67086 0.203223 5.66443 0.609668 4.72251C1.01611 3.78059 1.56772 2.96124 2.26448 2.26448C2.96124 1.56772 3.78059 1.01611 4.72251 0.609668C5.66443 0.203223 6.67086 0 7.74181 0C8.81276 0 9.8192 0.203223 10.7611 0.609668C11.703 1.01611 12.5224 1.56772 13.2191 2.26448C13.9159 2.96124 14.4675 3.78059 14.874 4.72251C15.2804 5.66443 15.4836 6.67086 15.4836 7.74181C15.4836 8.81276 15.2804 9.8192 14.874 10.7611C14.4675 11.703 13.9159 12.5224 13.2191 13.2191C12.5224 13.9159 11.703 14.4675 10.7611 14.874C9.8192 15.2804 8.81276 15.4836 7.74181 15.4836ZM7.74181 13.9353C9.45791 13.9353 10.9192 13.332 12.1256 12.1256C13.332 10.9192 13.9353 9.45791 13.9353 7.74181C13.9353 6.02571 13.332 4.56444 12.1256 3.35801C10.9192 2.15158 9.45791 1.54836 7.74181 1.54836C6.02571 1.54836 4.56444 2.15158 3.35801 3.35801C2.15158 4.56444 1.54836 6.02571 1.54836 7.74181C1.54836 9.45791 2.15158 10.9192 3.35801 12.1256C4.56444 13.332 6.02571 13.9353 7.74181 13.9353Z"
                fill="#FFB020"
              />
            </svg>
          </span>
          <CardTitle className="text-sm tracking-wider font-extralight text-white/80">
            FlickPoints Balance
          </CardTitle>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[42px] font-bold tracking-tight">
            {isBalanceLoading ? (
              <Skeleton className="h-[45px] w-[120px] rounded-md my-2" />
            ) : (
              totalPoints
            )}
          </span>

          {status !== "stable" && !isBalanceLoading && (
            <Badge
              className={clsx(
                "px-2.5 py-0.5 text-sm font-extralight",
                status === "up"
                  ? "bg-[#00C95020] text-[#7BF1A8]"
                  : "bg-[#FFF3F31A] text-[#FF6E6E]",
              )}
            >
              {status === "up" ? (
                <TrendingUp className="size-4!" />
              ) : (
                <TrendingDown className="size-4!" />
              )}
              {statusPercentage}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4 p-0">
        <div className="grid grid-cols-3 gap-3">
          {pointSummary.map((item) => (
            <div
              key={item.label}
              className="flex h-22 flex-col rounded-xl bg-white/10 p-3 border border-white/10 min-h-25"
            >
              <p className="text-[10px] font-extralight uppercase tracking-wider text-white/80">
                {item.label}
              </p>
              <div className="mt-auto text-lg font-bold">
                {isBalanceLoading ? (
                  <Skeleton className="h-[18px] w-[60px] rounded-md" />
                ) : (
                  item.value
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 
        <div className="grid grid-cols-2 gap-3">
          {couponsSummary.map((item) => (
            <div className="flex items-center gap-2 rounded-xl bg-white/10 p-3 border border-white/20">
              <span className="font-bold text-white">{item.value}</span>
              <span className="text-[0.6rem] font-extralight uppercase tracking-wider text-white/80">
                {item.label}
              </span>
            </div>
          ))}
        </div> */}

        <Button
          onClick={() => router.push("/campaigns")}
          className="flex h-13 w-full items-center justify-between rounded-2xl bg-white/10 p-3 text-left transition-colors hover:bg-white/15 border border-white/10"
        >
          <div className="flex items-center gap-2 ">
            <span className="size-2 rounded-full bg-[#0BB35A80]" />
            <span className="text-sm font-medium tracking-wide flex items-center gap-2 leading-none">
              {isBalanceLoading ? (
                <span className="inline-block h-[15px] w-[20px] rounded-md bg-white/20 animate-pulse" />
              ) : (
                activeCampaignsCount
              )}{" "}
              Active Campaigns
            </span>
          </div>
          <ChevronRight className="size-4 text-white/80" />
        </Button>
      </CardContent>
    </Card>
  );
};
