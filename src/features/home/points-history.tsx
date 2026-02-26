import { getRecentTransactions } from "@/api/points";
import Icon from "@/components/common/Icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@/store/features/user/useUser";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import dayjs from "dayjs";
import type { IconName } from "lucide-react/dynamic";
import Link from "next/link";
import { useMemo } from "react";
import { toast } from "sonner";

const transactionStatusConfig = {
  credit: "bg-linear-to-b from-[#0BB35A] to-[#059669]",
  debit: "bg-linear-to-b from-[#F54900] to-[#DB490A]",
};

export type TransactionType = "Earned" | "Redeemed";

export const PointsHistory = () => {
  const { user, selectedOutlet, selectedOutletId } = useUser();
  const { data: pointsHistoryData, isLoading: isPointsHistoryLoading } =
    useQuery({
      queryKey: ["recent-transactions", selectedOutletId],
      queryFn: async () => {
        try {
          const res = await getRecentTransactions({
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

  const { pointsHistoryItems, redirectUrl } = useMemo(() => {
    return {
      redirectUrl: "/history",
      pointsHistoryItems: pointsHistoryData?.transactions?.map((item: any) => ({
        key: item?.transactionId,
        description: `${item.title}: ${item.subtitle}`,
        transactionDate: item.transactionDate,
        points: item.points,
        icon: item?.transactionType === "Earned" ? "trending-up" : "gift",
        transactionType: item?.transactionType as TransactionType,
      })),
    };
  }, [pointsHistoryData]);

  return (
    <Card
      className="rounded-2xl border-0 gap-3 p-4"
      style={{ boxShadow: "0px 2px 8px 0px rgba(7, 42, 114, 0.08)" }}
    >
      <CardHeader className="flex flex-row items-center justify-between gap-0 p-0">
        <div>
          <CardTitle className="text-base font-semibold text-[#072A72]">
            Points History
          </CardTitle>
          <p className="text-xs text-slate-500">Recent transactions</p>
        </div>
        <Link
          href={redirectUrl}
          className="text-xs font-semibold text-[#0D50D8] hover:underline self-center"
        >
          View all
        </Link>
      </CardHeader>

      <CardContent className="space-y-3 p-0">
        {!isPointsHistoryLoading &&
          pointsHistoryItems?.map((item: any) => (
            <div
              key={item.key}
              className="flex items-center gap-4 rounded-xl bg-[#F9FAFB] px-4 py-3"
            >
              <span
                className={clsx(
                  "flex size-11 shrink-0 items-center justify-center rounded-full text-white",
                  item?.transactionType === "Earned"
                    ? transactionStatusConfig.credit
                    : transactionStatusConfig.debit,
                )}
              >
                <Icon
                  name={item.icon as IconName}
                  className="size-5"
                  strokeWidth={2}
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm text-[#072A72]">
                  {item.description}
                </p>
                <p className="text-xs text-slate-500">
                  {dayjs(item.transactionDate).format("MMM D, YYYY")}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p
                  className={`text-sm font-bold ${
                    item?.transactionType === "Earned"
                      ? "text-[#0BB35A]"
                      : "text-[#F54900]"
                  }`}
                >
                  {item?.transactionType === "Earned"
                    ? `+${item?.points}`
                    : `-${Math.abs(item?.points)}`}
                </p>
                <p className="text-[10px] font-light text-slate-500">pts</p>
              </div>
            </div>
          ))}

        {isPointsHistoryLoading &&
          Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-xl bg-[#F9FAFB] px-4 py-3"
            >
              <span
                className={clsx(
                  "flex size-11 shrink-0 items-center justify-center rounded-full text-white",
                )}
              >
                <Skeleton className="size-11 rounded-full" />
              </span>
              <div className="min-w-0 flex-1 space-y-2">
                <div className="font-semibold text-[#072A72]">
                  <Skeleton className="h-[18px] w-[110px] rounded-md" />
                </div>
                <div className="text-xs text-slate-500">
                  <Skeleton className="h-[14px] w-[70px] rounded-md" />
                </div>
              </div>
              <div className="shrink-0 text-right space-y-2 flex flex-col items-end">
                <div className="font-bold text-[#0BB35A]">
                  <Skeleton className="h-[16px] w-[50px] rounded-md" />
                </div>
                <div className="text-xs font-light text-slate-500">
                  <Skeleton className="h-[10px] w-[25px] rounded-md" />
                </div>
              </div>
            </div>
          ))}

        {!isPointsHistoryLoading && pointsHistoryItems?.length === 0 && (
          <div className="px-4 py-8 text-center text-slate-500 font-medium">
            No points history found
          </div>
        )}
      </CardContent>
    </Card>
  );
};
