import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { OverviewCard } from "./overview-card";
import { Filters } from "./filters";
import { useMemo, useState } from "react";
import { HistoryCard } from "./history-card";

export const HistoryFeature = () => {
  const [viewType, setViewType] = useState<"flickpoints" | "coupons">(
    "flickpoints"
  );

  const { historyItems } = useMemo(() => {
    return {
      historyItems: [
        {
          id: 1,
          title: "Winter Mega Sale",
          description: "Campaign Completion",
          points: 2500,
          date: "2024-11-25T00:00:00.000Z",
          icon: "trophy",
          status: "credit",
        },
        {
          id: 2,
          title: "Summer Sales Push",
          description: "Campaign Completion",
          points: 150,
          date: "2024-11-25T00:00:00.000Z",
          icon: "chart-line",
          status: "credit",
        },
        {
          id: 3,
          title: "Mini-Quest Completed",
          description: "Campaign Completion",
          points: 80,
          date: "2024-11-25T00:00:00.000Z",
          icon: "trophy",
          status: "credit",
        },
        {
          id: 4,
          title: "Redeemed: Cash Voucher",
          description: "Campaign Completion",
          points: 500,
          date: "2024-11-25T00:00:00.000Z",
          icon: "gift",
          status: "debit",
        },
        {
          id: 5,
          title: "Order #ORD-2478 Completed",
          description: "Campaign Completion",
          points: 200,
          date: "2024-11-25T00:00:00.000Z",
          icon: "chart-line",
          status: "credit",
        },
      ],
    };
  }, []);

  const router = useRouter();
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

      <OverviewCard callback={setViewType} />

      <div className="relative -top-10 -mb-[1rem] w-[93%] mx-auto">
        <Filters />
      </div>

      <div className="space-y-4 px-4 pb-6">
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#072A72]">
              {viewType === "flickpoints"
                ? "Transactions History"
                : "Coupons History"}
            </h2>

            <span className="text-sm text-[#6B7280]">
              {historyItems?.length}{" "}
              {viewType === "flickpoints" ? "transactions" : "coupons"}
            </span>
          </div>

          {historyItems?.map((item) => (
            <HistoryCard key={item.id} data={item} mode={viewType} />
          ))}
        </section>
      </div>
    </div>
  );
};
