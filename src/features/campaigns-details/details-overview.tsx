import Icon from "@/components/common/Icon";
import dayjs from "dayjs";
import { Flame, Star, Trophy } from "lucide-react";
import { useMemo } from "react";
import { useCountdown } from "./use-countdown";

export const INFINITY_SLAB_TYPES = [
  "ValueSlabStepMultiplier",
  "SlabMultiplier",
  "InfiniteStep",
];

export const DetailsOverview = ({
  campaignDetailsData,
}: {
  campaignDetailsData: any;
}) => {
  const infinitySlab = useMemo(() => {
    const allSlabs =
      campaignDetailsData?.programs?.flatMap((p: any) => p.allSlabs ?? []) ??
      [];
    const someSlabShowsInfinity =
      allSlabs.length > 0 &&
      allSlabs.some((s: any) =>
        INFINITY_SLAB_TYPES.includes(s.slabCalculationType),
      );
    return someSlabShowsInfinity;
  }, [campaignDetailsData]);

  const { campaignData } = useMemo(() => {
    return {
      campaignData: {
        name: campaignDetailsData?.campaign?.displayName,
        startDate: campaignDetailsData?.campaign?.startDate,
        endDate: campaignDetailsData?.campaign?.endDate,
        flickpoints: campaignDetailsData?.summary?.flickPointsEarned,
        outletRank: campaignDetailsData?.summary?.outletRank,
        totalParticipants: campaignDetailsData?.summary?.totalParticipants,
        // coupons: 2,
        potentialData: {
          flickpoints: campaignDetailsData?.summary?.flickPointsPotential,
          // coupons: 10,
        },
      },
    };
  }, [campaignDetailsData]);

  const { display } = useCountdown(campaignData?.endDate);

  return (
    <div className="relative overflow-hidden bg-linear-to-b from-[#0D50D8] via-[#0B42B8] to-[#072A72] p-4 text-white">
      <div className="bg-white/5 size-38 rounded-full absolute -top-19 -right-19"></div>

      <div className="bg-white/5 size-33 rounded-full absolute -bottom-15 -left-10"></div>

      <div className="flex items-center gap-3">
        {infinitySlab ? (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-[#FFFFFF] to-[#CDCDCD]">
            <Icon name="infinity" className="size-6 text-[#072A72]" />
          </div>
        ) : (
          <div className="bg-linear-to-b from-[#FEA90F] to-[#ED8302] p-1 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
            <div className="bg-white/20 rounded-xl p-2 flex items-center justify-center">
              <Trophy className="text-white size-5" />
            </div>
          </div>
        )}

        <div className="space-y-1">
          <h2 className="text-2xl font-bold">{campaignData.name}</h2>
          <p className="text-sm font-light text-white/80">
            {dayjs(campaignData.startDate).format("MMM D")} -{" "}
            {dayjs(campaignData.endDate).format("MMM D, YYYY")}
          </p>
        </div>
      </div>

      {/* Metric cards: FlickPoints + Coupons */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/10 border-white/20 border-[0.72px] p-3">
          <div className="flex items-center gap-1.5 text-[#9CA3AF]">
            <Flame className="size-4 text-[#F8FF20]" strokeWidth={2} />
            <span className="text-[10px] font-light uppercase tracking-wide text-white/70">
              Your Rank
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <div className="space-y-2">
              <p className="text-xl font-bold">
                #{campaignData.outletRank ?? "--"}
              </p>
              <p className="text-[10px] text-white/60">
                of {campaignData.totalParticipants}
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/10 border-white/20 border-[0.72px] p-3">
          <div className="flex items-center gap-1.5 text-[#9CA3AF]">
            <Star className="size-4 text-[#FFAA0E]" strokeWidth={2} />
            <span className="text-[10px] font-light uppercase tracking-wide text-white/70">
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
      </div>

      {/* Campaign Ends In countdown */}
      <div className="mt-4 space-y-2">
        <p className="text-xs font-medium text-white/90">Campaign Ends In</p>
        <div className="flex items-center gap-1 max-w-3/4">
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-white/20 py-2">
            <span className="text-lg font-bold tabular-nums text-white">
              {display.days}
            </span>
            <span className="text-[8px] text-white/80">Days</span>
          </div>
          <span className="flex shrink-0 flex-col items-center text-white">
            <span className="text-3xl">:</span>
          </span>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-white/20 py-2">
            <span className="text-lg font-bold tabular-nums text-white">
              {display.hours}
            </span>
            <span className="text-[8px] text-white/80">Hours</span>
          </div>
          <span className="flex shrink-0 flex-col items-center text-white">
            <span className="text-3xl">:</span>
          </span>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-white/20 py-2">
            <span className="text-lg font-bold tabular-nums text-white">
              {display.minutes}
            </span>
            <span className="text-[8px] text-white/80">Minutes</span>
          </div>
          <span className="flex shrink-0 flex-col items-center text-white">
            <span className="text-3xl">:</span>
          </span>
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-white/20 py-2">
            <span className="text-lg font-bold tabular-nums text-white">
              {display.seconds}
            </span>
            <span className="text-[8px] text-white/80">Seconds</span>
          </div>
        </div>
      </div>
    </div>
  );
};
