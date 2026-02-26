import { Card, CardContent } from "@/components/ui/card";
import clsx from "clsx";
import { Award, Check, Clock, Infinity, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CampaignSheet } from "./campaign-sheet";

export interface ProgramDetails {
  label: string;
  complete: boolean;
  target: number;
  current: number;
}

interface CampaignsCardProps {
  data: {
    id: string;
    name: string;
    duration: string;
    rank: string | undefined;
    isQualified: boolean;
    flickpoints: string;
    programsComplete: number;
    programsTotal: number;
    programItems: ProgramDetails[];
    infinitySlab: boolean;
  };
}

export const CampaignsCard: React.FC<CampaignsCardProps> = ({
  data: campaignData,
}) => {
  const router = useRouter();
  const [programSheetOpen, setProgramSheetOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<ProgramDetails | null>(
    null,
  );

  const openSheet = (data: ProgramDetails) => {
    setSelectedProgram(data);
    setProgramSheetOpen(true);
  };

  const closeSheet = () => {
    setProgramSheetOpen(false);
    setSelectedProgram(null);
  };

  return (
    <>
      <Card
        className="overflow-hidden border border-slate-200 bg-white shadow-sm gap-0 p-0"
        style={{ boxShadow: "0px 2px 8px 0px rgba(7, 42, 114, 0.08)" }}
        onClick={() => router.push(`/campaigns-details?id=${campaignData.id}`)}
      >
        <CardContent className="space-y-3 p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span
                className={clsx(
                  "flex size-11 shrink-0 items-center justify-center rounded-xl text-white",
                  campaignData.infinitySlab
                    ? "bg-linear-to-b from-[#0D50D8] to-[#072A72]"
                    : "bg-linear-to-b from-[#0BB35A] to-[#059669]",
                )}
              >
                {campaignData.infinitySlab ? (
                  <Infinity className="size-5.5" />
                ) : (
                  <TrendingUp className="size-5.5" />
                )}
              </span>
              <div>
                <h3 className="font-semibold text-based text-[#072A72]">
                  {campaignData.name}
                </h3>
                <span className="inline-flex items-center gap-1 text-[#6B7280]">
                  <Clock className="size-3!" />
                  <span className="text-xs font-semibold">
                    {campaignData.duration} left
                  </span>
                </span>
              </div>
            </div>

            {/* <Badge
              className={clsx(
                "gap-1 rounded-full px-2 py-1 border-0 font-semibold",
                campaignData.isQualified
                  ? "bg-[#D1FAE5] text-[#0BB35A]"
                  : "bg-[#FFF0D4] text-[#EA7B04]"
              )}
              onClick={(e) => {
                e.stopPropagation();
                openSheet({
                  label: "",
                  complete: false,
                  target: 0,
                  current: 0,
                });
              }}
            >
              {campaignData.isQualified ? (
                <CircleCheckBig className="size-4!" />
              ) : (
                <CircleAlert className="size-4!" />
              )}

              <span className="underline text-xs">
                {campaignData.isQualified ? "Qualified" : "Not Qualified"}
              </span>
            </Badge> */}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="text-xs rounded-full border-0 bg-[#E9F5FF] text-[#0D50D8] font-semibold">
              <Award className="size-3.5 text-[#0D50D8]" />#
              {campaignData.rank ? campaignData.rank : "--"}
            </Badge>
          </div>

          <div className="space-y-1 mt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#6B7280]">
                Programs
              </span>
              <span className="text-xs font-semibold text-[#0D50D8]">
                {campaignData.programsComplete}/{campaignData.programsTotal}{" "}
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
                  {campaignData.programItems.map((item) => (
                    <CarouselItem key={item.label} className="pl-2 basis-auto!">
                      <Badge
                        className={clsx(
                          "text-[11.04px]! gap-1.5 w-full justify-start border-0 px-2.5 py-1.5 text-xs rounded-full whitespace-nowrap cursor-pointer",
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
          <div className="grid grid-cols-1 gap-2 text-sm">
            {/* <span className="flex flex-col bg-[#F9FAFB] rounded-xl p-2 gap-1">
              <span className="text-slate-500 font-light text-xs">Coupons</span>
              <span className="font-bold text-[#8B5CF6]">
                {campaignData.coupons}
              </span>
            </span> */}
            <span className="flex flex-col bg-[#F9FAFB] rounded-xl p-2 gap-1">
              <span className="text-slate-500 font-light text-xs">
                Flickpoints
              </span>
              <span className="text-base font-bold text-[#0BB35A]">
                {campaignData.flickpoints}
              </span>
            </span>
          </div>
        </CardContent>
      </Card>

      <CampaignSheet
        open={programSheetOpen}
        toggle={closeSheet}
        data={
          selectedProgram ?? {
            label: "",
            complete: false,
            target: 0,
            current: 0,
          }
        }
      />
    </>
  );
};
