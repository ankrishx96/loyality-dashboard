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
import { Award, Check, CircleStar, Clock } from "lucide-react";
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
          return res?.data;
        } catch (error: any) {
          toast.error(getErrorFromApi(error));
          return {};
        }
      },
      select: (data) => {
        const campaigns = Array.isArray(data?.data) ? data.data : [];
        return campaigns.filter(
          (campaign: any) =>
            (campaign?.campaignStatus ?? "active") === "active",
        );
      },
      enabled: selectedOutletId != null,
    });

  const { campaignsData, viewAllUrl } = useMemo(() => {
    return {
      viewAllUrl: "/campaigns",
      campaignsData: activeCampaignsData?.map((data: any) => ({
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
        <div className="px-4 py-8 text-center text-slate-500 font-medium text-sm">
          No active campaigns found
        </div>
      )}

      <Carousel
        opts={{
          align: "start",
          loop: false,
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
                className="overflow-hidden border border-slate-200 bg-white shadow-sm gap-0 p-0 h-full"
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

                    <div className="flex gap-2 items-center">
                      {/* <Badge className="rounded-full border-0 bg-[#E9F5FF] text-[#0D50D8] font-semibold">
                        <Award className="size-3.5 text-[#0D50D8]" />#
                        {campaign.rank ? campaign.rank : "--"}
                      </Badge> */}
                      <Badge className="gap-1 rounded-full border-0 bg-[#F3F4F6] text-[#6B7280] font-semibold">
                        <Clock className="size-3! text-[#FFB020]" />
                        {campaign.duration}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-3 mt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#6B7280]">
                        Programs
                      </span>
                      <span className="text-[10px] font-semibold text-[#6B7280]">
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
                        <CarouselContent className="-ml-1.5 mr-0.5">
                          {campaign?.programItems?.map((item: any) => (
                            <CarouselItem
                              key={item.label}
                              className="pl-2 py-1 basis-auto!"
                            >
                              <Badge
                                className={clsx(
                                  "text-[10px]! gap-1.5 w-full justify-start border-0 px-2.5 py-1.5 text-xs rounded-full whitespace-nowrap",
                                  item.complete
                                    ? "bg-[#F0FDF4] text-[#072A72] border-[#0BB35A30] border-[0.72px] font-semibold"
                                    : "bg-[#F9FAFB] text-[#6B7280] border-[#0BB35A] border-[0.72px]",
                                )}
                              >
                                <span
                                  className={clsx(
                                    "flex size-4 shrink-0 items-center justify-center rounded-full ",
                                    item.complete
                                      ? "bg-[#0BB35A]"
                                      : "bg-[#A9A9A9]",
                                  )}
                                >
                                  <Check
                                    className="size-3 text-white"
                                    strokeWidth={2}
                                  />
                                </span>

                                {item.label}
                              </Badge>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                      </Carousel>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex col-span-full bg-[#F5F5F5] rounded-full px-3 py-1.5 gap-1 justify-between">
                      <div className="flex gap-2 items-center align-middle">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M7.74181 10.0256L9.89017 11.6514C10.045 11.7547 10.1998 11.7579 10.3547 11.6611C10.5095 11.5643 10.5547 11.4256 10.4902 11.245L9.67727 8.5547L11.7869 7.04505C11.9417 6.92892 11.9869 6.78376 11.9224 6.60957C11.8579 6.43538 11.7353 6.34829 11.5547 6.34829H8.9805L8.10955 3.52252C8.04503 3.34188 7.92245 3.25156 7.74181 3.25156C7.56117 3.25156 7.43859 3.34188 7.37408 3.52252L6.50312 6.34829H3.92897C3.74833 6.34829 3.62575 6.43538 3.56123 6.60957C3.49672 6.78376 3.54188 6.92892 3.69672 7.04505L5.80636 8.5547L4.99347 11.245C4.92895 11.4256 4.97411 11.5643 5.12895 11.6611C5.28379 11.7579 5.43862 11.7547 5.59346 11.6514L7.74181 10.0256ZM7.74181 15.4836C6.67086 15.4836 5.66443 15.2804 4.72251 14.874C3.78059 14.4675 2.96124 13.9159 2.26448 13.2191C1.56772 12.5224 1.01611 11.703 0.609668 10.7611C0.203223 9.8192 0 8.81276 0 7.74181C0 6.67086 0.203223 5.66443 0.609668 4.72251C1.01611 3.78059 1.56772 2.96124 2.26448 2.26448C2.96124 1.56772 3.78059 1.01611 4.72251 0.609668C5.66443 0.203223 6.67086 0 7.74181 0C8.81276 0 9.8192 0.203223 10.7611 0.609668C11.703 1.01611 12.5224 1.56772 13.2191 2.26448C13.9159 2.96124 14.4675 3.78059 14.874 4.72251C15.2804 5.66443 15.4836 6.67086 15.4836 7.74181C15.4836 8.81276 15.2804 9.8192 14.874 10.7611C14.4675 11.703 13.9159 12.5224 13.2191 13.2191C12.5224 13.9159 11.703 14.4675 10.7611 14.874C9.8192 15.2804 8.81276 15.4836 7.74181 15.4836ZM7.74181 13.9353C9.45791 13.9353 10.9192 13.332 12.1256 12.1256C13.332 10.9192 13.9353 9.45791 13.9353 7.74181C13.9353 6.02571 13.332 4.56444 12.1256 3.35801C10.9192 2.15158 9.45791 1.54836 7.74181 1.54836C6.02571 1.54836 4.56444 2.15158 3.35801 3.35801C2.15158 4.56444 1.54836 6.02571 1.54836 7.74181C1.54836 9.45791 2.15158 10.9192 3.35801 12.1256C4.56444 13.332 6.02571 13.9353 7.74181 13.9353Z"
                            fill="#FFB020"
                          />
                        </svg>

                        <span className="text-[#6B7280] font-semibold text-[10px]">
                          Flickpoints
                        </span>
                      </div>
                      <span className="font-bold text-sm text-[#0BB35A]">
                        {campaign.flickpoints}
                      </span>
                    </div>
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
