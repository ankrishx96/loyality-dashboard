import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, Ticket, TrendingDown, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";

interface OverviewCardProps {
  callback: (type: "flickpoints" | "coupons") => void;
  data: {
    totalPoints: number;
    earnedPoints: number;
    redeemedPoints: number;
  };
  isLoading: boolean;
}
export const OverviewCard: React.FC<OverviewCardProps> = ({
  callback,
  data,
  isLoading = false,
}) => {
  const [cardType, setCardType] = useState<"flickpoints" | "coupons">(
    "flickpoints",
  );

  const {
    totalPoints,
    earnedPoints,
    redeemedPoints,
    couponsCount,
    earnedCouponsCount,
    redeemedCouponsCount,
  } = useMemo(() => {
    return {
      totalPoints: data?.totalPoints,
      earnedPoints: data?.earnedPoints,
      redeemedPoints: data?.redeemedPoints,
      couponsCount: 0,
      earnedCouponsCount: 0,
      redeemedCouponsCount: 0,
    };
  }, [data]);

  const handleCardTypeChange = (type: "flickpoints" | "coupons") => {
    callback(type);
    setCardType(type);
  };

  return (
    <div className="bg-linear-to-b relative overflow-hidden from-[#0D50D8] via-[#0B42B8] to-[#072A72] px-4 py-6 flex flex-col gap-6 shadow-lg min-h-60">
      <div className="bg-white/5 size-38 rounded-full absolute -top-15 -right-15"></div>

      <div className="bg-white/5 size-33 rounded-full absolute -bottom-5 -left-10"></div>

      <div className="flex justify-between items-center">
        <div className="flex gap-3 items-center">
          {cardType === "coupons" ? (
            <div className="bg-linear-to-b from-[#8B5CF6] to-[#6F3CE3] p-1 rounded-2xl flex items-center justify-center">
              <div className="bg-white/20 rounded-2xl p-3 flex items-center justify-center">
                <Ticket className="text-white size-6" />
              </div>
            </div>
          ) : (
            <div className="bg-linear-to-b from-[#FEA90F] to-[#ED8302] p-1 rounded-2xl flex items-center justify-center">
              <div className="bg-white/20 rounded-2xl p-3 flex items-center justify-center">
                <Sparkles className="text-white size-6" />
              </div>
            </div>
          )}

          <div>
            <div className="text-white/80 font-light text-sm">
              Balance {cardType === "flickpoints" ? "FlickPoints" : "Coupons"}
            </div>
            <div className="text-white text-2xl font-bold leading-tight">
              {isLoading ? (
                <Skeleton className="h-[35px] w-[100px] rounded-md" />
              ) : cardType === "flickpoints" ? (
                totalPoints
              ) : (
                couponsCount
              )}
            </div>
          </div>
        </div>

        {/* {cardType === "flickpoints" ? (
          <Button
            onClick={() => handleCardTypeChange("coupons")}
            className="flex items-center gap-1 bg-white/10 border border-white/10 rounded-full text-white font-light hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            <div className="bg-[#AE8AFF] rounded-md p-1 flex items-center justify-center">
              <Ticket className="size-4 text-white" />
            </div>
            Coupons
          </Button>
        ) : (
          <Button
            onClick={() => handleCardTypeChange("flickpoints")}
            className="flex items-center gap-1 bg-white/10 border border-white/10 rounded-full text-white font-light hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            <div className="bg-[#FCA60E] rounded-md p-1 flex items-center justify-center">
              <Sparkles className="size-4 text-white" />
            </div>
            FlickPoints
          </Button>
        )} */}
      </div>

      <div className="flex gap-4">
        <div className="flex-1 gap-1 bg-white/10 border border-white/20 rounded-xl p-3 flex flex-col items-start">
          <span className="flex items-center gap-2 text-white/80 text-xs font-light">
            <TrendingUp className="size-4 text-[#0BB35A]" />
            Lifetime Earning
          </span>
          <span className="text-white text-sm font-bold">
            {isLoading ? (
              <Skeleton className="h-[20px] w-[50px] rounded-md" />
            ) : cardType === "flickpoints" ? (
              earnedPoints
            ) : (
              earnedCouponsCount
            )}
          </span>
        </div>

        <div className="flex-1 gap-1 bg-white/10 border border-white/20 rounded-xl p-3 flex flex-col items-start">
          <span className="flex items-center gap-2 text-white/80 text-xs font-light">
            <TrendingDown className="size-4 text-[#FF0000]" />
            Redeemed
          </span>
          <span className="text-white text-sm font-bold">
            {isLoading ? (
              <Skeleton className="h-[20px] w-[50px] rounded-md" />
            ) : cardType === "flickpoints" ? (
              redeemedPoints
            ) : (
              redeemedCouponsCount
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
