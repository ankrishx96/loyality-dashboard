import { Progress } from "@/components/ui/progress";
import { Check, Package } from "lucide-react";
import { useMemo } from "react";

export type SlabMarker = {
  slabStartPercentage: number;
  [key: string]: unknown;
};

export interface ProgressWithMarkerProps {
  /** Current achievement value (e.g. 250) */
  achievement: number;
  /** All slabs for this program; used to derive current/previous/next by slabStartPercentage */
  allSlabs?: SlabMarker[] | null;
  /** Optional: fallback when allSlabs is empty – bar shows current/max only */
  current?: number;
  max?: number;
}

function SlabIcon({ role }: { role: "previous" | "current" | "next" }) {
  if (role === "previous") {
    return (
      <div className="flex size-5 items-center justify-center rounded-full bg-linear-to-r from-[#D2D2D2] to-[#D3D3D3]">
        <Check className="size-3 text-white" strokeWidth={2.5} />
      </div>
    );
  }
  if (role === "current") {
    return (
      <div className="flex size-5 items-center justify-center rounded-full bg-linear-to-r from-[#0BB35A] to-[#20E17B]">
        <Check className="size-3 text-white" strokeWidth={2.5} />
      </div>
    );
  }
  return (
    <div className="flex size-5 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm">
      <Package className="size-3 text-amber-700" strokeWidth={2} />
    </div>
  );
}

export const ProgressWithMarker: React.FC<ProgressWithMarkerProps> = ({
  achievement,
  allSlabs = [],
  current,
  max,
}) => {
  const { displaySlabs, currentSlab, minVal, range, achievementPercent } =
    useMemo(() => {
      console.log(allSlabs);

      const slabs = Array.isArray(allSlabs) ? allSlabs : [];
      const sorted = [...slabs].sort(
        (a, b) => a.slabStartPercentage - b.slabStartPercentage,
      );

      // Keep one marker per slab threshold so UI stays stable even with duplicate slabs.
      const uniqueSorted = sorted.filter(
        (slab, idx, arr) =>
          idx === 0 ||
          slab.slabStartPercentage !== arr[idx - 1].slabStartPercentage,
      );

      const achieved = sorted.filter(
        (s) => s.slabStartPercentage <= achievement,
      );
      const currentSlab =
        achieved.length > 0 ? achieved[achieved.length - 1] : null;

      const displaySlabs = uniqueSorted;
      const minVal =
        displaySlabs.length > 0
          ? Math.min(
              ...displaySlabs.map((s) => s.slabStartPercentage),
              achievement,
            )
          : 0;
      const maxVal =
        displaySlabs.length > 0
          ? Math.max(
              ...displaySlabs.map((s) => s.slabStartPercentage),
              achievement,
            )
          : Math.max(achievement, 1);
      const range = maxVal - minVal || 1;
      const achievementPercent = ((achievement - minVal) / range) * 100;
      return {
        displaySlabs,
        currentSlab,
        minVal,
        range,
        achievementPercent: Math.min(100, Math.max(0, achievementPercent)),
      };
    }, [allSlabs, achievement]);

  const slabRole = (slab: SlabMarker): "previous" | "current" | "next" => {
    if (slab.slabStartPercentage <= achievement) {
      return currentSlab?.slabStartPercentage === slab.slabStartPercentage
        ? "current"
        : "previous";
    }
    return "next";
  };

  if (displaySlabs.length === 0) {
    const safeMax = max ?? 1;
    const percent = Math.max(
      0,
      Math.min(100, ((current ?? achievement) / safeMax) * 100),
    );
    return (
      <div className="space-y-1">
        <span className="text-sm font-light text-[#6B7280]">Progress</span>
        <div className="relative mt-2 w-full">
          <div
            className="absolute flex flex-col items-center"
            style={{
              left: `${percent}%`,
              transform: "translateX(-48%)",
              top: -23,
            }}
          >
            <span className="text-xs font-semibold text-[#181818]">
              {current ?? achievement}
            </span>
            <svg
              width="7"
              height="5"
              viewBox="0 0 7 5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.45335 4.61751C3.25573 4.91701 2.8163 4.91701 2.61867 4.61751L0.0835218 0.775371C-0.135824 0.442942 0.102586 -6.06139e-07 0.500859 -5.71321e-07L5.57116 -1.28061e-07C5.96944 -9.32429e-08 6.20785 0.442943 5.9885 0.775371L3.45335 4.61751Z"
                fill="#181818"
              />
            </svg>
          </div>
          <div className="relative">
            <Progress
              value={percent}
              className="h-3 bg-[#E5E7EB] [&>div]:bg-linear-to-r [&>div]:from-[#82ABFF] [&>div]:to-[#0D50D8]"
            />
            <div
              className="absolute top-1/2 shadow-md size-4 rounded-full border-[3px] border-[#0B59F9] bg-white"
              style={{
                left: `${percent}%`,
                transform: "translate(-50%, -50%)",
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  const progressBarPercent = achievementPercent;
  const barTop = 28;
  const slabLeftPercent = (slab: SlabMarker) =>
    ((slab.slabStartPercentage - minVal) / range) * 100;
  const clampPercent = (value: number) => Math.min(98, Math.max(2, value));

  return (
    <div className="space-y-1 px-4">
      <span className="text-sm font-normal text-[#6B7280]">Progress</span>
      <div className="relative w-full pt-8 pb-14">
        {/* Achievement value + arrow above bar */}
        <div
          className="absolute flex flex-col items-center z-10"
          style={{
            left: `${achievementPercent}%`,
            transform: "translateX(-50%)",
            top: 0,
          }}
        >
          <span className="text-[10px] font-medium text-[#181818]">
            {achievement}
          </span>
          <svg
            width="7"
            height="5"
            viewBox="0 0 7 5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.45335 4.61751C3.25573 4.91701 2.8163 4.91701 2.61867 4.61751L0.0835218 0.775371C-0.135824 0.442942 0.102586 -6.06139e-07 0.500859 -5.71321e-07L5.57116 -1.28061e-07C5.96944 -9.32429e-08 6.20785 0.442943 5.9885 0.775371L3.45335 4.61751Z"
              fill="#181818"
            />
          </svg>
        </div>

        {/* Progress bar track (full width, gray) */}
        <div
          className="absolute left-0 right-0 h-3 rounded-full bg-[#E5E7EB]"
          style={{ top: barTop }}
        />
        {/* Progress bar fill (blue up to achievement) */}
        <div
          className="absolute left-0 h-3 rounded-l-full transition-all duration-300"
          style={{
            top: barTop,
            width: `${Math.min(100, Math.max(0, progressBarPercent))}%`,
            background: "linear-gradient(to right, #82ABFF, #0D50D8)",
          }}
        />
        {/* Achievement dot on bar */}
        <div
          className="absolute size-4 rounded-full border-[3px] border-white bg-[#0D50D8] shadow-md"
          style={{
            left: `${achievementPercent}%`,
            transform: "translate(-50%, -50%)",
            top: barTop + 6,
          }}
        />

        {/* Slab markers centered on the bar line */}
        {displaySlabs.map((slab, idx) => {
          const leftPercent = slabLeftPercent(slab);
          const role = slabRole(slab);
          const barCenterY = barTop + 6;
          return (
            <div
              key={idx}
              className="absolute flex flex-col items-center"
              style={{
                left: `${clampPercent(leftPercent)}%`,
                transform: "translateX(-50%)",
                top: barCenterY,
              }}
            >
              <div className="-translate-y-1/2">
                <SlabIcon role={role} />
              </div>
              <span className="text-xs font-medium text-[#6B7280] bg-slate-100 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                {slab.slabStartPercentage}+
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
