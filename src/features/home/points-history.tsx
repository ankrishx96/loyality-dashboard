import Icon from "@/components/common/Icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import clsx from "clsx";
import dayjs from "dayjs";
import type { IconName } from "lucide-react/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

const transactionStatusConfig = {
  credit: "bg-linear-to-b from-[#0BB35A] to-[#059669]",
  debit: "bg-linear-to-b from-[#F54900] to-[#DB490A]",
};

export const PointsHistory = () => {
  const router = useRouter();

  const { pointsHistoryItems, redirectUrl } = useMemo(() => {
    return {
      redirectUrl: "/history",
      pointsHistoryItems: [
        {
          description: "Campaign: Summer Sales Push",
          date: "2024-11-25T00:00:00.000Z",
          points: 150,
          icon: "chart-line",
          status: transactionStatusConfig.credit,
        },
        {
          description: "Mini-Quest Completed",
          date: "2024-11-24T00:00:00.000Z",
          points: 80,
          icon: "trophy",
          status: transactionStatusConfig.credit,
        },
        {
          description: "Redeemed: Cash Voucher",
          date: "2024-10-23T00:00:00.000Z",
          points: -500,
          icon: "gift",
          status: transactionStatusConfig.debit,
        },
        {
          description: "Order #ORD-2478 Completed",
          date: "2024-09-22T00:00:00.000Z",
          points: 200,
          icon: "chart-line",
          status: transactionStatusConfig.credit,
        },
      ],
    };
  }, []);

  return (
    <Card
      className="rounded-2xl border-0 gap-3 p-4"
      style={{ boxShadow: "0px 2px 8px 0px rgba(7, 42, 114, 0.08)" }}
    >
      <CardHeader className="flex flex-row items-center justify-between gap-0 p-0">
        <div>
          <CardTitle className="text-lg font-bold text-[#072A72]">
            Points History
          </CardTitle>
          <p className="text-sm text-slate-500">Recent transactions</p>
        </div>
        <Link
          href={redirectUrl}
          className="text-sm font-semibold text-[#0D50D8] hover:underline self-center"
        >
          View all
        </Link>
      </CardHeader>

      <CardContent className="space-y-3 p-0">
        {pointsHistoryItems.map((item) => (
          <div
            key={`${item.description}-${item.date}`}
            className="flex items-center gap-4 rounded-xl bg-[#F9FAFB] px-4 py-3"
          >
            <span
              className={clsx(
                "flex size-11 shrink-0 items-center justify-center rounded-full text-white",
                item.status
              )}
            >
              <Icon
                name={item.icon as IconName}
                className="size-5"
                strokeWidth={2}
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[#072A72]">{item.description}</p>
              <p className="text-xs text-slate-500">
                {dayjs(item.date).format("MMM D, YYYY")}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p
                className={
                  item.points >= 0
                    ? "font-bold text-[#0BB35A]"
                    : "font-bold text-[#F54900]"
                }
              >
                {item.points >= 0 ? `+${item.points}` : item.points}
              </p>
              <p className="text-xs font-light text-slate-500">pts</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
