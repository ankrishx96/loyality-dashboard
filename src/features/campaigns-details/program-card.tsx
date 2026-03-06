import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import clsx from "clsx";
import { Info, Package } from "lucide-react";
import { useMemo, useState } from "react";
import { ProgressWithMarker } from "./progess-w-marker";
import { RewardDetails } from "./reward-details";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useIsMobile } from "@/hooks/use-mobile";

export interface ProgramDetails {
  achievementPercentage: number;
  nextSlab: {
    slabStartPercentage: number;
  };
  achievement: number;
  rewardsAchieved: number;
  name: string;
  description: string;
  duration: string;
  unitsAchieved: number;
  flickpointsEarned: number;
  currentProgress: number;
  maxProgress: number;
  allSlabs?: { slabStartPercentage: number; [key: string]: unknown }[] | null;
}
interface ProgramCardProps {
  programData: ProgramDetails;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ programData }) => {
  const [rewardDetailsOpen, setRewardDetailsOpen] = useState(false);
  const [unitsTooltipOpen, setUnitsTooltipOpen] = useState(false);
  const [pointsTooltipOpen, setPointsTooltipOpen] = useState(false);
  const isMobile = useIsMobile();

  const toggleRewardDetails = () => {
    setRewardDetailsOpen((prev) => !prev);
  };
  const { programDetails } = useMemo(() => {
    return {
      programDetails: {
        name: programData?.name ?? "",
        description: programData?.description ?? "",
        unitsAchieved: programData?.achievement ?? 0,
        flickpointsEarned: programData?.rewardsAchieved ?? 0,
        currentProgress: programData?.achievement ?? 0,
        maxProgress: programData?.nextSlab?.slabStartPercentage ?? 0,
      },
    };
  }, [programData]);

  return (
    <>
      <Card
        className="overflow-hidden border border-slate-200 bg-white shadow-sm gap-0 p-0"
        style={{ boxShadow: "0px 2px 8px 0px rgba(7, 42, 114, 0.08)" }}
      >
        <CardContent className="space-y-3 p-4">
          <div className="flex items-start justify-between border-b pb-2.5">
            <div className="flex items-center gap-2">
              <span
                className={clsx(
                  "flex size-11 shrink-0 items-center justify-center rounded-xl text-[#0D50D8] bg-[#0D50D812]",
                )}
              >
                <Package className="size-6" strokeWidth={2} />
              </span>
              <div className="flex flex-col gap-1">
                <h3
                  className="font-bold text-[#072A72] text-base"
                  style={{ lineHeight: "1" }}
                >
                  {programDetails.name}
                </h3>
                <span className="font-light text-xs text-[#6B7280]">
                  {programDetails.description}
                </span>
              </div>
            </div>
            {/* <Badge
              onClick={openSheet}
              className="gap-1 px-2 py-1 rounded-full border-0 bg-[#D1FAE5] text-[#0BB35A] font-semibold"
            >
              <CircleCheckBig className="size-3!" />
              <span className="underline cursor-pointer">Qualified</span>
            </Badge>

            <Badge
              onClick={openSheet}
              className="gap-1 px-2 py-1 rounded-full border-0 bg-[#FFF0D4] text-[#EA7B04] font-semibold"
            >
              <CircleAlert className="size-3!" />
              <span className="underline cursor-pointer">Not Qualified</span>
            </Badge> */}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col bg-[#F4F7FE] rounded-2xl p-3">
              <div className="text-[#6B7280] font-medium text-xs flex justify-between gap-2">
                Units Achieved
                {isMobile ? (
                  <Popover
                    open={unitsTooltipOpen}
                    onOpenChange={(open) => {
                      setUnitsTooltipOpen(open);
                      if (open) setPointsTooltipOpen(false);
                    }}
                  >
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        aria-label="Units achieved info"
                        className="inline-flex items-center"
                      >
                        <Info className="text-[#6B7280] size-4" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent
                      side="top"
                      align="end"
                      sideOffset={0}
                      className="bg-foreground text-background border-0 w-fit rounded-md px-3 py-1.5 italic whitespace-normal break-words text-xs max-w-[180px]"
                    >
                      Number of units you've sold under this program.
                    </PopoverContent>
                  </Popover>
                ) : (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        aria-label="Units achieved info"
                        className="inline-flex items-center"
                      >
                        <Info className="text-[#6B7280] size-4" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="max-w-[180px] italic whitespace-normal break-words px-3 py-2 text-xs"
                    >
                      Number of units you've sold under this program.
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>

              <span className="text-[#0D50D8] font-bold text-base">
                {programDetails.unitsAchieved}
              </span>
            </div>
            <div className="flex flex-col bg-[#E9FDF2] rounded-2xl p-3">
              <div className="flex items-center justify-between gap-1">
                <div className="text-[#6B7280] font-medium text-xs flex justify-between gap-2">
                  FlickPoints Earned
                  {isMobile ? (
                    <Popover
                      open={pointsTooltipOpen}
                      onOpenChange={(open) => {
                        setPointsTooltipOpen(open);
                        if (open) setUnitsTooltipOpen(false);
                      }}
                    >
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          aria-label="FlickPoints earned info"
                          className="inline-flex items-center"
                        >
                          <Info className="text-[#6B7280] size-4" />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent
                        side="top"
                        align="end"
                        sideOffset={0}
                        className="bg-foreground text-background border-0 w-fit rounded-md px-3 py-1.5 italic whitespace-normal break-words text-xs max-w-[180px]"
                      >
                        Calculated as: Units sold x points per unit (based on
                        your highest slab).
                      </PopoverContent>
                    </Popover>
                  ) : (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          aria-label="FlickPoints earned info"
                          className="inline-flex items-center"
                        >
                          <Info className="text-[#6B7280] size-4" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        className="max-w-[180px] italic whitespace-normal break-words px-3 py-2 text-xs"
                      >
                        Calculated as: Units sold x points per unit (based on
                        your highest slab).
                      </TooltipContent>
                    </Tooltip>
                  )}
                </div>
              </div>
              <span className="text-[#0BB35A] font-bold text-base">
                {programDetails.flickpointsEarned}
              </span>
            </div>
          </div>

          <ProgressWithMarker
            achievement={programData?.achievement ?? 0}
            allSlabs={programData?.allSlabs}
            current={programDetails?.currentProgress}
            max={programDetails?.maxProgress}
          />

          <div className="mt-3 flex items-center gap-2 justify-between bg-linear-to-r from-[#EFF4FF] via-[#BFD4FF] to-[#ECF2FE] px-3 py-2 rounded-full">
            <span className="text-xs text-[#282828] font-normal">
              Click on "Reward Details" for more info.
            </span>

            <Button
              className="text-xs font-medium rounded-full bg-linear-to-r from-[#0D50D8] to-[#072A72] text-white px-6 py-2"
              onClick={() => toggleRewardDetails()}
            >
              Reward Details
            </Button>
          </div>
        </CardContent>
      </Card>

      <RewardDetails
        open={rewardDetailsOpen}
        toggle={toggleRewardDetails}
        data={programData}
      />
    </>
  );
};
