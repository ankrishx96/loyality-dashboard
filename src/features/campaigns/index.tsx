import { fetchCampaignRules } from "@/api/campaign";
import { Loading } from "@/components/common/loading";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser } from "@/store/features/user/useUser";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import dayjs from "dayjs";
import { ChevronLeft, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { INFINITY_SLAB_TYPES } from "../campaigns-details/details-overview";
import { CampaignsCard } from "./campaigns-card";

export const CampaignsFeature = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("active");
  const [searchQuery, setSearchQuery] = useState("");

  const tabList = [
    { label: "Active", value: "active" },
    { label: "Completed", value: "completed" },
  ];

  const { user, selectedOutlet, selectedOutletId } = useUser();

  const { data: activeCampaignsData, isLoading: isActiveCampaignsLoading } =
    useQuery({
      queryKey: ["campaigns", selectedOutletId],
      queryFn: async () => {
        try {
          const res = await fetchCampaignRules({
            outletId: selectedOutletId!,
            companyId: selectedOutlet?.companyId ?? user?.companyId,
          });
          return res?.data;
        } catch (error: any) {
          toast.error(getErrorFromApi(error));
          return {};
        }
      },
      enabled: selectedOutletId != null,
    });

  const { filteredCampaigns } = useMemo(() => {
    const list =
      activeCampaignsData?.data?.map((data: any) => ({
        id: data?.id,
        name: data?.displayName,
        duration: (() => {
          const start = dayjs();
          const end = dayjs(data?.endDate);
          if (!start.isValid() || !end.isValid()) return "";
          const diffMonths = end.diff(start, "month");
          const diffDays = end.diff(start, "day");
          if (diffMonths > 0) {
            const remainingDays = end
              .subtract(diffMonths, "month")
              .diff(start, "day");
            if (remainingDays > 0) {
              return `${diffMonths} month${
                diffMonths > 1 ? "s" : ""
              } ${remainingDays} day${remainingDays > 1 ? "s" : ""}`;
            }
            return `${diffMonths} month${diffMonths > 1 ? "s" : ""}`;
          }
          return `${diffDays} day${diffDays > 1 ? "s" : ""}`;
        })(),
        rank: data?.rank,
        programsComplete: data?.criterias?.filter(
          (criteria: any) => criteria?.isComplete,
        ).length,
        programsTotal: data?.criterias?.length,
        programItems: data?.criterias?.map((criteria: any) => ({
          label: criteria?.name,
          complete: criteria?.isComplete,
        })),
        flickpoints: data?.campaignFlickpoints,
        status: (data?.campaignStatus ?? "active") as "active" | "completed",
        infinitySlab: (() => {
          const allSlabs =
            data?.criterias?.flatMap((p: any) => p.slabs ?? []) ?? [];
          const someSlabShowsInfinity =
            allSlabs.length > 0 &&
            allSlabs.some((s: any) =>
              INFINITY_SLAB_TYPES.includes(s.slabCalculationType),
            );
          return someSlabShowsInfinity;
        })(),
      })) ?? [];

    const query = searchQuery.trim().toLowerCase();
    const byStatus = list.filter(
      (c: any) => (c.status ?? "active").toLowerCase() === activeTab,
    );
    const bySearch = query
      ? byStatus.filter((c: any) =>
          (c.name ?? "").toLowerCase().includes(query),
        )
      : byStatus;

    return { filteredCampaigns: bySearch };
  }, [activeCampaignsData, activeTab, searchQuery]);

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
        <span className="text-[#072A72] text-[20px] font-semibold leading-[1.2]">
          Campaigns
        </span>
      </div>

      <div className="relative bg-white px-4 py-3 border-b">
        <Search className="absolute left-8 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
        <Input
          type="search"
          placeholder="Search campaigns..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-10 text-sm rounded-xl bg-[#F9FAFB] border-[#ECECEC] border pl-10 pr-4 text-slate-700 placeholder:text-slate-500 placeholder:text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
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
                "text-sm flex-1 rounded-xl px-4 py-2 font-medium transition-colors",
                "data-[state=active]:bg-white data-[state=active]:text-[#0D50D8] data-[state=active]:shadow-none data-[state=active]:font-semibold",
                "data-[state=inactive]:text-[#6B7280] data-[state=inactive]:hover:text-slate-700 font-normal",
              )}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {isActiveCampaignsLoading && (
        <div className="flex items-center justify-center h-[calc(100vh-260px)]">
          <Loading message="Loading campaigns..." />
        </div>
      )}

      {!isActiveCampaignsLoading && (
        <div className="space-y-6 p-4">
          {filteredCampaigns?.length === 0 ? (
            <p className="text-center text-slate-500 py-8 text-sm">
              {searchQuery.trim()
                ? "No campaigns match your search."
                : `No ${activeTab} campaigns.`}
            </p>
          ) : (
            filteredCampaigns?.map((campaign: any) => (
              <CampaignsCard key={campaign.id} data={campaign} />
            ))
          )}
        </div>
      )}
    </div>
  );
};
