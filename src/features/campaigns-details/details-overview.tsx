import Icon from "@/components/common/Icon";
import dayjs from "dayjs";
import { Gift, Star } from "lucide-react";
import type { IconName } from "lucide-react/dynamic";
import { useMemo } from "react";
import { useCountdown } from "./use-countdown";

export const DetailsOverview = () => {
  const { campaignData } = useMemo(() => {
    return {
      campaignData: {
        icon: "infinity",
        name: "Campaign Two",
        startDate: dayjs().startOf("day").toISOString(),
        endDate: dayjs().add(2, "day").endOf("day").toISOString(),
        flickpoints: 1840,
        coupons: 2,
        potentialData: {
          flickpoints: 2500,
          coupons: 10,
        },
      },
    };
  }, []);

  const { display } = useCountdown(campaignData.endDate);

  return (
    <div className="bg-linear-to-b from-[#0D50D8] via-[#0B42B8] to-[#072A72] p-4 text-white">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-[#FFFFFF] to-[#CDCDCD]">
          <Icon
            name={campaignData.icon as IconName}
            className="size-6 text-[#072A72]"
          />
        </div>
        <div>
          <h2 className="text-lg font-bold">{campaignData.name}</h2>
          <p className="text-xs text-white/80">
            {dayjs(campaignData.startDate).format("MMM D")} -{" "}
            {dayjs(campaignData.endDate).format("MMM D, YYYY")}
          </p>
        </div>
      </div>

      {/* Metric cards: FlickPoints + Coupons */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/10 p-3">
          <div className="flex items-center gap-1.5 text-[#9CA3AF]">
            <Star className="size-4 text-[#FFAA0E]" strokeWidth={2} />
            <span className="text-[10px] font-medium uppercase tracking-wide text-white/70">
              FlickPoints
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <div className="space-y-2">
              <p className="text-xl font-bold">{campaignData.flickpoints}</p>
              <p className="text-[10px] text-white/60">Earned</p>
            </div>
            <div className="text-right space-y-2">
              <p className="text-xl font-bold text-[#A7BAE4]">
                {campaignData.potentialData?.flickpoints ?? "--"}
              </p>
              <p className="text-[10px] text-white/60">Potential</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/10 p-3">
          <div className="flex items-center gap-1.5 text-[#9CA3AF]">
            <Gift className="size-4 text-[#F9FAFB]" strokeWidth={2} />
            <span className="text-[10px] font-medium uppercase tracking-wide text-white/70">
              Coupons
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <div className="space-y-2">
              <p className="text-xl font-bold">{campaignData.coupons}</p>
              <p className="text-[10px] text-white/60">Earned</p>
            </div>
            <div className="text-right space-y-2">
              <p className="text-xl font-bold text-[#A7BAE4]">
                {campaignData.potentialData?.coupons ?? "--"}
              </p>
              <p className="text-[10px] text-white/60">Potential</p>
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Ends In countdown */}
      <div className="mt-4 space-y-2">
        <p className="text-sm font-medium text-white/90">Campaign Ends In</p>
        <div className="flex items-center gap-1 max-w-3/4">
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-white/20 py-2">
            <span className="text-md font-bold tabular-nums text-white">
              {display.days}
            </span>
            <span className="text-[8px] text-white/80">Days</span>
          </div>
          <span className="flex shrink-0 flex-col items-center text-white">
            <span className="text-3xl">:</span>
          </span>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-white/20 py-2">
            <span className="text-md font-bold tabular-nums text-white">
              {display.hours}
            </span>
            <span className="text-[8px] text-white/80">Hours</span>
          </div>
          <span className="flex shrink-0 flex-col items-center text-white">
            <span className="text-3xl">:</span>
          </span>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-white/20 py-2">
            <span className="text-md font-bold tabular-nums text-white">
              {display.minutes}
            </span>
            <span className="text-[8px] text-white/80">Minutes</span>
          </div>
          <span className="flex shrink-0 flex-col items-center text-white">
            <span className="text-3xl">:</span>
          </span>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-white/20 py-2">
            <span className="text-md font-bold tabular-nums text-white">
              {display.seconds}
            </span>
            <span className="text-[8px] text-white/80">Seconds</span>
          </div>
        </div>
      </div>
    </div>
  );
};
