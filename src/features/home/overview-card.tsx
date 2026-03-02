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
          label: "Total Points Earned",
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
            <CircleStar className="size-5" />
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
