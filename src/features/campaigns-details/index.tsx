import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import clsx from "clsx";
import { useMemo, useState } from "react";
import { CampaignCard } from "./campaign-card";
import { DetailsOverview } from "./details-overview";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

type CampaignsDetailsFeatureProps = {
  campaignId?: string;
};

export interface CampaignCardData {
  name: string;
  duration: string;
  unitsAchieved: number;
  flickpointsEarned: number;
  currentProgress: number;
  maxProgress: number;
}

export const CampaignsDetailsFeature = ({
  campaignId,
}: CampaignsDetailsFeatureProps) => {
  const [activeTab, setActiveTab] = useState("overview");
  const router = useRouter();

  const tabList = [
    { value: "overview", label: "Overview", disabled: false },
    { value: "leaderboard", label: "Leaderboard", disabled: true },
    { value: "help", label: "Help", disabled: true },
  ] as const;

  const { campaignCardsData } = useMemo(() => {
    return {
      campaignCardsData: [
        {
          name: "Campaign One",
          duration: "1mo",
          unitsAchieved: 150,
          flickpointsEarned: 1500,
          currentProgress: 10,
          maxProgress: 100,
        },
        {
          name: "Campaign Two",
          duration: "1mo",
          unitsAchieved: 250,
          flickpointsEarned: 3500,
          currentProgress: 20,
          maxProgress: 100,
        },
        {
          name: "Campaign Three",
          duration: "1mo",
          unitsAchieved: 350,
          flickpointsEarned: 500,
          currentProgress: 30,
          maxProgress: 100,
        },
        {
          name: "Campaign Four",
          duration: "1mo",
          unitsAchieved: 150,
          flickpointsEarned: 1500,
          currentProgress: 40,
          maxProgress: 100,
        },
      ],
    };
  }, []);

  return (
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
          Campaigns Details
        </span>
      </div>

      <DetailsOverview />

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full bg-white px-4 py-3 border-b"
      >
        <TabsList className="h-12 w-full p-1 rounded-xl bg-[#F3F4F6]">
          {tabList.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className={clsx(
                "flex-1 rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                "data-[state=active]:bg-white data-[state=active]:text-[#0D50D8] data-[state=active]:shadow-none data-[state=active]:font-semibold",
                "data-[state=inactive]:text-[#6B7280] data-[state=inactive]:hover:text-slate-700"
              )}
              disabled={tab?.disabled ?? false}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="space-y-6 px-4 py-6">
        {campaignCardsData.map((campaign) => (
          <CampaignCard key={campaign.name} campaign={campaign} />
        ))}
      </div>
    </div>
  );
};
