import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import clsx from "clsx";
import { CircleAlert, CircleCheckBig, Info, Trophy } from "lucide-react";
import { useState } from "react";
import { CampaignCardData } from ".";
import { ProgressWithMarker } from "./progess-w-marker";
import { RewardDetails } from "./reward-details";
import { CampaignSheet } from "../campaigns/campaign-sheet";

export interface CampaignCardProps {
  campaign: CampaignCardData;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign }) => {
  const [rewardDetailsOpen, setRewardDetailsOpen] = useState(false);
  const [campaignSheetOpen, setCampaignSheetOpen] = useState(false);

  const toggleRewardDetails = () => {
    setRewardDetailsOpen((prev) => !prev);
  };

  const openSheet = () => {
    setCampaignSheetOpen(true);
  };

  const closeSheet = () => {
    setCampaignSheetOpen(false);
  };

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
                  "flex size-11 shrink-0 items-center justify-center rounded-xl text-white bg-linear-to-b from-[#0BB35A] to-[#059669]"
                )}
              >
                <Trophy className="size-5" strokeWidth={2} />
              </span>
              <div>
                <h3
                  className="font-bold text-[#072A72]"
                  style={{ lineHeight: "1" }}
                >
                  {campaign.name}
                </h3>
                <span className="font-light text-xs text-[#6B7280]">
                  Buy XYZ units
                </span>
              </div>
            </div>
            <Badge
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
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col bg-[#F4F7FE] rounded-2xl p-3">
              <span className="text-[#6B7280] font-medium text-xs">
                Units Achieved
              </span>

              <span className="text-[#0D50D8] font-bold text-md">
                {campaign.unitsAchieved}
              </span>
            </div>
            <div className="flex flex-col bg-[#E9FDF2] rounded-2xl p-3">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[#6B7280] font-medium text-xs">
                  FlickPoints Earned
                </span>
                <span
                  className="inline-flex items-center"
                  title="Total FlickPoints earned in this campaign"
                >
                  <Info className="size-3 text-[#A1A6B6]" />
                </span>
              </div>
              <span className="text-[#0BB35A] font-bold text-md">
                {campaign.flickpointsEarned}
              </span>
            </div>
          </div>

          <ProgressWithMarker
            current={campaign.currentProgress}
            max={campaign.maxProgress}
          />

          <div className="flex items-center justify-between bg-linear-to-r from-[#EFF4FF] via-[#BFD4FF] to-[#ECF2FE] px-3 py-2 rounded-full">
            <div className="flex flex-col">
              <span className="text-xs text-[#282828] font-normal">
                Reward Calculation as per{" "}
                <span className="font-semibold text-[#282828]">Slab 2</span>.
              </span>
              <span className="text-xs text-[#282828] font-normal">
                Current earning is{" "}
                <span className="font-bold text-[#282828]">2 pts/unit.</span>
              </span>
            </div>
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
        data={campaign}
      />

      <CampaignSheet
        open={campaignSheetOpen}
        toggle={closeSheet}
        data={{
          label: "",
          complete: false,
          target: 0,
          current: 0,
        }}
      />
    </>
  );
};
