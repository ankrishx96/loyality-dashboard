import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import clsx from "clsx";
import { ChevronLeft, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CampaignsCard } from "./campaigns-card";
import { useRouter } from "next/navigation";

export const CampaignsFeature = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("active");

  const tabList = [
    {
      label: "Active",
      value: "active",
    },
    {
      label: "Completed",
      value: "completed",
    },
  ];

  const { campaignsData } = useMemo(() => {
    return {
      campaignsData: [
        {
          id: "campaign-one",
          name: "Campaign One",
          duration: "1mo",
          rank: "18",
          isQualified: true,
          coupons: "04",
          flickpoints: "420",
          programsComplete: 2,
          programsTotal: 4,
          programItems: [
            {
              label: "Premium SKU Target",
              complete: true,
              target: 100,
              current: 40,
            },
            {
              label: "Volume Milestone",
              complete: true,
              target: 100,
              current: 30,
            },
            { label: "Daily Target", complete: false, target: 100, current: 0 },
          ],
        },
        {
          id: "campaign-two",
          name: "Campaign Two",
          duration: "1mo",
          rank: "18",
          isQualified: false,
          coupons: "04",
          flickpoints: "420",
          programsComplete: 2,
          programsTotal: 4,
          programItems: [
            {
              label: "Premium SKU Target",
              complete: true,
              target: 100,
              current: 100,
            },
            {
              label: "Volume Milestone",
              complete: true,
              target: 100,
              current: 89,
            },
            { label: "Daily Target", complete: false, target: 100, current: 0 },
          ],
        },
        {
          id: "campaign-three",
          name: "Campaign Three",
          duration: "1mo",
          rank: "18",
          isQualified: false,
          coupons: "04",
          flickpoints: "420",
          programsComplete: 2,
          programsTotal: 4,
          programItems: [
            {
              label: "Premium SKU Target",
              complete: true,
              target: 100,
              current: 10,
            },
            {
              label: "Volume Milestone",
              complete: true,
              target: 100,
              current: 20,
            },
            { label: "Daily Target", complete: false, target: 100, current: 0 },
          ],
        },
        {
          id: "campaign-four",
          name: "Campaign Four",
          duration: "1mo",
          rank: undefined,
          isQualified: false,
          coupons: "04",
          flickpoints: "420",
          programsComplete: 2,
          programsTotal: 4,
          programItems: [
            {
              label: "Premium SKU Target",
              complete: true,
              target: 100,
              current: 40,
            },
            {
              label: "Volume Milestone",
              complete: true,
              target: 100,
              current: 100,
            },
            {
              label: "Daily Target",
              complete: false,
              target: 100,
              current: 10,
            },
            {
              label: "Daily Target",
              complete: false,
              target: 100,
              current: 20,
            },
          ],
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
        aria-label="Back to home"
      >
        <span className="flex items-center">
          <ChevronLeft className="size-6 text-[#072A72]" />
        </span>
        <span className="text-[#072A72] text-2xl font-bold leading-[1.2]">
          Campaigns
        </span>
      </div>

      <div className="relative bg-white px-4 py-3 border-b">
        <Search className="absolute left-8 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
        <Input
          type="search"
          placeholder="Search campaigns..."
          className="h-10 rounded-xl bg-[#F9FAFB] border-[#ECECEC] border pl-10 pr-4 text-slate-700 placeholder:text-slate-500 placeholder:text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
          aria-label="Search campaigns"
        />
      </div>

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
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="space-y-6 px-4 py-6">
        {campaignsData.map((campaign) => (
          <CampaignsCard key={campaign.id} data={campaign} />
        ))}
      </div>
    </div>
  );
};
