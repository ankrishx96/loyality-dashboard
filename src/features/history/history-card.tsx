import Icon from "@/components/common/Icon";
import { Badge } from "@/components/ui/badge";
import clsx from "clsx";
import dayjs from "dayjs";
import { Calendar, X } from "lucide-react";
import type { IconName } from "lucide-react/dynamic";
import { useMemo } from "react";
import { TransactionType } from "../home/points-history";

const iconConfig = {
  credit: "text-[#0BB35A] bg-[#F0FDF4]",
  debit: "text-[#EF4444] bg-[#FEF2F2]",
};

interface HistoryCardProps {
  mode?: "flickpoints" | "coupons";
  data: {
    title: string;
    subtitle: string;
    points: number;
    date: string;
    icon: string;
    status: string;
    transactionType: string;
    transactionDate: string;
  };
}

export const HistoryCard: React.FC<HistoryCardProps> = ({
  data,
  mode = "flickpoints",
}) => {
  const {
    title,
    description,
    points,
    date,
    icon,
    transactionType,
    transactionDate,
  } = useMemo(() => {
    return {
      title: data.title,
      description: data.subtitle,
      points: data.points,
      date: data.date,
      icon: data?.transactionType === "Earned" ? "trending-up" : "gift",
      transactionType: data?.transactionType as TransactionType,
      transactionDate: data?.transactionDate,
    };
  }, [data]);

  if (mode === "coupons") {
    return (
      <div className="flex flex-col bg-white rounded-2xl p-4 drop-shadow-md w-full">
        <div className="flex items-start">
          <div
            className={clsx(
              "relative flex size-12 items-center justify-center rounded-2xl mr-3",
              iconConfig[transactionType === "Earned" ? "credit" : "debit"]
            )}
          >
            <Icon name={icon as IconName} className="size-6" />
            {/* <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-[#0BB35A]">
              <Check className="size-3 stroke-[2.5] text-white" />
            </span> */}

            <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-[#6B7280]">
              <X className="size-3 stroke-[2.5] text-white" />
            </span>
          </div>

          <div className="flex flex-col flex-1">
            <div className="flex justify-between items-start gap-1">
              <div className="flex-1">
                <div className="font-bold text-lg text-[#183484] leading-tight">
                  {title}
                </div>
                <div className="text-[#6B7280] text-sm">{description}</div>
                <span className="text-[#072A72] text-sm">Winter Mega Sale</span>
              </div>

              <Badge className="bg-[#F0FDF4] text-white rounded-full">
                <span className="text-[#0BB35A] font-bold text-[0.8rem]">
                  FREE SHIP
                </span>
              </Badge>
            </div>

            <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#E3E7EF]">
              <div className="flex-1 flex gap-2">
                <Calendar className="w-4 h-4 text-[#8E97A8]" />
                <span className="text-[#8E97A8] text-sm">
                  {dayjs(date).format("MMM D")}
                </span>
              </div>

              <span className="text-[#0BB35A] font-bold text-[0.8rem]">
                +1 Earned
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col bg-white rounded-2xl p-4 pb-7 w-full border-[#E8E8ED] border"
      style={{
        boxShadow: "0px 1px 2px -1px #0000001A, 0px 1px 3px 0px #0000001A",
      }}
    >
      <div className="flex items-start">
        <div
          className={clsx(
            "flex size-12 items-center justify-center rounded-2xl mr-3",
            iconConfig[transactionType === "Earned" ? "credit" : "debit"]
          )}
        >
          <Icon name={icon as IconName} className="size-6" />
        </div>

        <div className="flex flex-col flex-1">
          <div className="flex justify-between">
            <div className="flex-1 space-y-1">
              <div className="font-bold text-lg text-[#183484] leading-tight">
                {title}
              </div>
              <div className="text-[#6B7280] text-sm">{description}</div>
            </div>
            <div className="flex flex-col items-end ml-2 gap-1 min-w-[80px]">
              <span
                className={clsx(
                  "font-bold text-lg leading-none",
                  transactionType === "Earned"
                    ? "text-[#0BB35A]"
                    : "text-[#EF4444]"
                )}
              >
                {transactionType === "Earned" ? "+" : "-"}
                {points}
              </span>
              <span className="text-[#6B7280] text-xs">Points</span>
            </div>
          </div>

          <div className="grid grid-cols-[auto_1fr] items-center gap-2 mt-2 pt-2 border-t border-[#F3F4F6]">
            <Calendar
              className="size-3.5 shrink-0 text-[#8E97A8]"
              strokeWidth={2}
              aria-hidden
            />
            <span className="text-[#8E97A8] text-xs leading-none self-center">
              {dayjs(transactionDate).format("MMM D")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
