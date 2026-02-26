import { fetchCampaignRules } from "@/api/campaign";
import Icon from "@/components/common/Icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useUser } from "@/store/features/user/useUser";
import { getErrorFromApi } from "@/utils/helperFunctions";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import dayjs from "dayjs";
import { Award, Check, Clock } from "lucide-react";
import type { IconName } from "lucide-react/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { toast } from "sonner";
import { INFINITY_SLAB_TYPES } from "../campaigns-details/details-overview";

export const ActiveCampaignsCard = () => {
  const router = useRouter();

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
          return res?.data || [];
        } catch (error: any) {
          toast.error(getErrorFromApi(error));
          return { data: [] };
        }
      },
      enabled: selectedOutletId != null,
    });

  const { campaignsData, viewAllUrl } = useMemo(() => {
    return {
      viewAllUrl: "/campaigns",
      campaignsData: activeCampaignsData?.data?.map((data: any) => ({
        id: data?.id,
        name: data?.displayName,
        // Calculate duration from startDate and endDate in months/days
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
      })),
    };
  }, [activeCampaignsData]);

  const handleViewCampaign = (campaignId: string) => {
    router.push(`/campaigns-details?id=${encodeURIComponent(campaignId)}`);
  };

  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-[#072A72] px-4">
          Active Campaigns
        </h2>

        <Link
          href={viewAllUrl}
          className="text-xs font-semibold text-[#0D50D8] hover:underline"
        >
          View all
        </Link>
      </div>

      {campaignsData?.length === 0 && (
        <div className="px-4 py-8 text-center text-slate-500 font-medium">
          No active campaigns found
        </div>
      )}

      <Carousel
        opts={{
          align: "start",
          loop: true,
          dragFree: false,
          watchDrag: (_emblaApi, evt) => {
            const target = evt?.target as Element | null;
            return !target?.closest?.("[data-program-tags]");
          },
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2">
          {campaignsData?.map((campaign: any) => (
            <CarouselItem
              key={campaign.id}
              className={
                campaignsData?.length === 1
                  ? "basis-full pl-2 sm:basis-full"
                  : "basis-[85%] pl-2 sm:basis-[78%]"
              }
            >
              <Card
                className="overflow-hidden border border-slate-200 bg-white shadow-sm gap-0 p-0"
                style={{ boxShadow: "0px 2px 8px 0px rgba(7, 42, 114, 0.08)" }}
              >
                <CardContent className="space-y-3 p-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon
                        name={
                          campaign.infinitySlab ? "infinity" : "trending-up"
                        }
                        className="size-5 text-[#0D50D8]"
                      />
                      <h3 className="font-bold text-[#072A72] text-sm">
                        {campaign.name}
                      </h3>
                    </div>
                    <Badge className="gap-1 rounded-full border-0 bg-[#F3F4F6] text-[#6B7280] font-semibold">
                      <Clock className="size-3! text-[#FFB020]" />
                      {campaign.duration}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="rounded-full border-0 bg-[#E9F5FF] text-[#0D50D8] font-semibold">
                      <Award className="size-3.5 text-[#0D50D8]" />#
                      {campaign.rank ? campaign.rank : "--"}
                    </Badge>
                  </div>

                  <div className="space-y-1 mt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#6B7280]">
                        Programs
                      </span>
                      <span className="text-[10px] font-semibold text-[#0D50D8]">
                        {campaign.programsComplete}/{campaign.programsTotal}{" "}
                        Complete
                      </span>
                    </div>
                    <div data-program-tags className="w-full">
                      <Carousel
                        opts={{
                          align: "start",
                          loop: false,
                          containScroll: "trimSnaps",
                        }}
                        className="w-full overflow-hidden"
                      >
                        <CarouselContent className="-ml-2">
                          {campaign?.programItems?.map((item: any) => (
                            <CarouselItem
                              key={item.label}
                              className="pl-2 basis-auto!"
                            >
                              <Badge
                                className={clsx(
                                  "text-[10px]! gap-1.5 w-full justify-start border-0 px-2.5 py-1.5 text-xs rounded-full whitespace-nowrap",
                                  item.complete
                                    ? "bg-[#F0FDF4] text-[#072A72] border-[#0BB35A30] border-[0.72px] font-semibold"
                                    : "bg-[#F9FAFB] text-[#6B7280] font-light border-[#E8E8ED] border-[0.72px]",
                                )}
                              >
                                {item.complete ? (
                                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#0BB35A]">
                                    <Check
                                      className="size-3 text-white"
                                      strokeWidth={2}
                                    />
                                  </span>
                                ) : (
                                  <span className="size-3.5 rounded-full bg-[#E8E8ED] border border-[#E8E8ED]" />
                                )}
                                {item.label}
                              </Badge>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                      </Carousel>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {/* <span className="flex flex-col bg-[#F9FAFB] rounded-xl p-2 gap-1">
                      <span className="text-slate-500 font-light text-xs">
                        Coupons
                      </span>
                      <span className="font-bold text-[#8B5CF6]">
                        {campaign.coupons}
                      </span>
                    </span> */}
                    <span className="flex flex-col bg-[#F9FAFB] rounded-xl p-2 gap-1">
                      <span className="text-slate-500 font-light text-[9px]">
                        Flickpoints
                      </span>
                      <span className="font-bold text-sm text-[#0BB35A]">
                        {campaign.flickpoints}
                      </span>
                    </span>
                  </div>
                  <Button
                    className="w-full rounded-2xl bg-[#0D50D8] py-2.5 text-xs font-medium text-white hover:bg-[#0D50D8]/90"
                    onClick={() => handleViewCampaign(campaign.id)}
                  >
                    View Campaign
                  </Button>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};
