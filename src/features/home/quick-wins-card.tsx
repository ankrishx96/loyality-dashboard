import { fetchCampaignRules } from "@/api/campaign";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useUser } from "@/store/features/user/useUser";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { useQuery } from "@tanstack/react-query";
import { Trophy } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { toast } from "sonner";

export const QuickWinsCard = () => {
  const { user, selectedOutlet, selectedOutletId } = useUser();
  const router = useRouter();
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

  const campaigns = useMemo(() => {
    const raw = activeCampaignsData?.data;
    return Array.isArray(raw) ? raw : [];
  }, [activeCampaignsData]);

  const quickWinsItems = useMemo(() => {
    const programEntries: Array<{
      campaignId: string;
      campaignName: string;
      programName: string;
      goal: string;
      current: number;
      total: number;
      points: number;
      gap: number;
    }> = [];

    for (const campaign of campaigns) {
      const campaignId = campaign.id ?? "";
      const campaignName = campaign.displayName ?? "";
      const criterias = campaign?.criterias ?? [];

      for (const criteria of criterias) {
        if (criteria.isComplete) continue;

        const achievement = Number(criteria.achievement) ?? 0;
        const rewardAchieved = Number(criteria.rewardAchieved) ?? 0;

        const slabs = (criteria.slabs ?? [])
          .slice()
          .sort(
            (
              a: { slabStartPercentage: number },
              b: { slabStartPercentage: number },
            ) => a.slabStartPercentage - b.slabStartPercentage,
          );

        const nextSlab = slabs.find(
          (s: { slabStartPercentage: number }) =>
            s.slabStartPercentage > achievement,
        );
        if (!nextSlab) continue;

        const gap = nextSlab.slabStartPercentage - achievement;
        const points = nextSlab.rewardQuantity - rewardAchieved;
        const programName = criteria.name ?? criteria.displayShortName ?? "";

        programEntries.push({
          campaignId,
          campaignName,
          programName,
          goal: `Reach ${nextSlab.slabStartPercentage} to earn ${nextSlab.rewardQuantity} pts`,
          current: achievement,
          total: nextSlab.slabStartPercentage,
          points,
          gap,
        });
      }
    }

    programEntries.sort((a, b) => a.gap - b.gap);
    return programEntries.slice(0, 2).map(({ gap: _g, ...rest }) => rest);
  }, [campaigns]);

  const handleViewCampaign = (campaignId: string) => {
    router.push(`/campaigns-details?id=${encodeURIComponent(campaignId)}`);
  };

  return (
    <section className="space-y-2">
      <h2 className="text-base font-semibold text-[#072A72] px-4">
        Quick Wins
      </h2>
      <div className="space-y-4">
        {quickWinsItems.map((item) => {
          const progressPercent =
            item.total > 0 ? (item.current / item.total) * 100 : 0;
          return (
            <Card
              key={`${item.campaignName}-${item.programName}`}
              className="rounded-2xl border-0 gap-3 p-4"
              style={{ boxShadow: "0px 2px 8px 0px rgba(7, 42, 114, 0.08)" }}
              onClick={() =>
                item.campaignId && handleViewCampaign(item.campaignId)
              }
              role="button"
            >
              <CardContent className="space-y-3 p-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="text-[10px] px-2 py-1 font-semibold rounded-full border-[#0D50D8]/20 bg-[#F0F9FF] text-[#0D50D8]">
                    <Trophy className="mr-1 size-3.5" />
                    {item.campaignName}
                  </Badge>
                  <Badge className="text-[10px] px-2 py-1 font-semibold rounded-full border-[#ED8301]/31 bg-[#FFFAF3] text-[#ED8301]">
                    {item.programName}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-sm text-[#072A72]">
                    {item.goal}
                  </p>
                  <Progress
                    value={progressPercent}
                    className="h-2 bg-[#E5E7EB] [&>div]:bg-linear-to-b [&>div]:from-[#0D50D8] [&>div]:to-[#072A72] [&>div]:rounded-full"
                  />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">
                      {item.current} / {item.total}
                    </span>
                    <span className="font-semibold text-[#0BB35A]">
                      {item.points > 0
                        ? `+${item.points} pts`
                        : `${item.points} pts`}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {quickWinsItems.length === 0 && (
          <div className="px-4 py-8 text-center text-slate-500 font-medium text-sm">
            No Quick wins found
          </div>
        )}
      </div>
    </section>
  );
};
