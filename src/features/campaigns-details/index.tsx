import { fetchCampaignDetails } from "@/api/campaign";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser } from "@/store/features/user/useUser";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { DetailsOverview } from "./details-overview";
import { ProgramCard } from "./program-card";

type CampaignsDetailsFeatureProps = {
  campaignId?: string;
};

export interface CampaignCardData {
  achievementPercentage: number;
  nextSlab: {
    slabStartPercentage: number;
  };
  name: string;
  description: string;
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

  const { user, selectedOutlet, selectedOutletId } = useUser();

  const { data: campaignDetailsData, isLoading: isCampaignDetailsLoading } =
    useQuery({
      queryKey: ["campaign-details", selectedOutletId, campaignId],
      queryFn: async () => {
        try {
          const res = await fetchCampaignDetails({
            outletId: selectedOutletId!,
            companyId: selectedOutlet?.companyId ?? user?.companyId,
            ruleId: campaignId!,
          });
          return res?.data;
        } catch (error: any) {
          toast.error(getErrorFromApi(error));
          return {};
        }
      },
      enabled: selectedOutletId != null && campaignId != null,
    });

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
        <span className="text-[#072A72] text-[20px] font-semibold leading-[1.2]">
          Campaigns Details
        </span>
      </div>

      <DetailsOverview campaignDetailsData={campaignDetailsData?.data} />

      {/* <Tabs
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
                "data-[state=inactive]:text-[#6B7280] data-[state=inactive]:hover:text-slate-700 font-normal",
              )}
              disabled={tab?.disabled ?? false}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs> */}

      <div className="space-y-6 p-4">
        {campaignDetailsData?.data?.programs?.map((program: any) => (
          <ProgramCard key={program.name} programData={program} />
        ))}
      </div>
    </div>
  );
};
