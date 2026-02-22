import { getPointsHistory } from "@/api/points";
import { useUser } from "@/store/features/user/useUser";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";
import { ChevronLeft, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { TransactionType } from "../home/points-history";
import { Filters } from "./filters";
import { HistoryCard } from "./history-card";
import { OverviewCard } from "./overview-card";
import { Skeleton } from "@/components/ui/skeleton";

export const HistoryFeature = () => {
  const [viewType, setViewType] = useState<"flickpoints" | "coupons">(
    "flickpoints"
  );

  const [filters, setFilters] = useState({
    overview: "all",
    tab: "week",
  });

  const router = useRouter();

  const { user, selectedOutlet, selectedOutletId } = useUser();

  const { data: pointsHistoryData, isLoading: isPointsHistoryLoading } =
    useQuery({
      queryKey: ["points-history", selectedOutletId],
      queryFn: async () => {
        try {
          const res = await getPointsHistory({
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

  const rawData = useMemo(() => {
    const payload = pointsHistoryData?.data;
    return {
      transactions: payload?.transactions ?? [],
      totalFlickPoints: payload?.totalFlickPoints,
      totalEarned: payload?.totalEarned,
      totalRedeemed: payload?.totalRedeemed,
    };
  }, [pointsHistoryData]);

  const filteredTransactions = useMemo(() => {
    let transactions = rawData?.transactions ?? [];
    if (filters.overview === "earned")
      transactions = transactions.filter(
        (item: { transactionType?: TransactionType }) =>
          item?.transactionType === "Earned"
      );
    else if (filters.overview === "redeemed")
      transactions = transactions.filter(
        (item: { transactionType?: TransactionType }) =>
          item?.transactionType === "Redeemed"
      );

    if (filters.tab !== "alltime") {
      const startDate =
        filters.tab === "week"
          ? dayjs().startOf("week")
          : dayjs().startOf("month");
      transactions = transactions.filter(
        (item: { transactionDate?: string }) =>
          item?.transactionDate &&
          !dayjs(item.transactionDate).isBefore(startDate)
      );
    }

    return transactions;
  }, [rawData.transactions, filters.overview, filters.tab]);

  return (
    <div>
      <div>
        <div
          className="flex items-center gap-2 px-4 py-5 border-b cursor-pointer"
          onClick={() => router.back()}
          role="button"
          aria-label="Back to campaigns"
        >
          <span className="flex items-center">
            <ChevronLeft className="size-6 text-[#072A72]" />
          </span>
          <span className="text-[#072A72] text-2xl font-bold leading-[1.2]">
            Points History
          </span>
        </div>
      </div>

      <OverviewCard
        callback={setViewType}
        data={{
          totalPoints: rawData.totalFlickPoints,
          earnedPoints: rawData.totalEarned,
          redeemedPoints: rawData.totalRedeemed,
        }}
        isLoading={isPointsHistoryLoading}
      />

      <div className="relative -top-10 -mb-[1rem] w-[90%] mx-auto">
        <Filters filters={filters} setFilters={setFilters} />
      </div>

      <div className="space-y-4 px-4 pb-6">
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#072A72]">
              {viewType === "flickpoints"
                ? "Transactions History"
                : "Coupons History"}
            </h2>

            {!!filteredTransactions?.length && (
              <span className="text-sm text-[#6B7280]">
                {filteredTransactions.length}{" "}
                {viewType === "flickpoints" ? "transactions" : "coupons"}
              </span>
            )}
          </div>

          {isPointsHistoryLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <HistoryCardSkeleton key={i} />
            ))
          ) : filteredTransactions && filteredTransactions.length > 0 ? (
            filteredTransactions.map((item: any) => (
              <HistoryCard
                key={item.transactionId}
                data={item}
                mode={viewType}
              />
            ))
          ) : (
            <div className="bg-white rounded-2xl shadow-md px-8 py-10 flex flex-col items-center w-full border border-[#ECECEC]">
              <span className="mb-4 flex items-center justify-center rounded-full bg-[#F5F6F8] p-4">
                <FileText className="size-8 text-[#9CA3AF]" />
              </span>
              <h3 className="text-xl font-semibold text-[#183484] mb-2">
                Nothing here yet
              </h3>
              <p className="text-sm text-[#6B7280] mb-2 text-center">
                No {viewType === "flickpoints" ? "transactions" : "coupons"} to
                display at this moment.
              </p>
              <span className="text-xs text-[#B0B8C5]">
                Your history will appear here when you start earning or
                redeeming.
              </span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

const HistoryCardSkeleton = () => {
  return (
    <div className="flex flex-col bg-white rounded-2xl p-4 drop-shadow-md w-full">
      <div className="flex items-start">
        <div className="flex size-12 items-center justify-center rounded-2xl mr-3">
          <Skeleton className="size-12 rounded-lg" />
        </div>

        <div className="flex flex-col flex-1">
          <div className="flex justify-between">
            <div className="flex-1">
              <Skeleton className="h-6 w-28 mb-2 rounded-md" />
              <Skeleton className="h-3 w-36 rounded-md" />
            </div>
            <div className="flex flex-col items-end ml-2 gap-1 min-w-[80px]">
              <Skeleton className="h-6 w-12 rounded-md mb-1" />
              <Skeleton className="h-4 w-10 rounded-md" />
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-[#E3E7EF]">
            <Skeleton className="w-4 h-4 rounded-md" />
            <Skeleton className="h-4 w-16 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
};
