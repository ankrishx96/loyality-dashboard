import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { X, Info, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface RewardDetailsProps {
  open: boolean;
  toggle: () => void;
  data: any;
}

export const RewardDetails: React.FC<RewardDetailsProps> = ({
  open,
  toggle,
  data,
}) => {
  return (
    <Sheet open={open} onOpenChange={toggle}>
      <SheetContent
        side="bottom"
        className="rounded-t-2xl border-0 px-4 pb-8 pt-2 max-h-[88vh] flex flex-col overflow-y-auto [&>button]:hidden"
      >
        <div className="mx-auto mb-2 h-1 w-10 shrink-0 rounded-full bg-slate-300" />

        <div className="flex items-center justify-between">
          <SheetTitle className="text-lg font-bold text-[#072A72]">
            Reward Details
          </SheetTitle>
          <Button
            variant="ghost"
            onClick={toggle}
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close"
          >
            <X className="size-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#EFF6FF] p-3">
            <p className="text-xs font-medium text-[#6B7280]">Current Slab</p>
            <p className="text-lg font-bold text-[#0D50D8]">30+ Units</p>
          </div>
          <div className="rounded-xl bg-[#DCFCE7] p-3">
            <p className="text-xs font-medium text-[#6B7280]">
              FlickPoints Earned
            </p>
            <p className="text-lg font-bold text-[#0BB35A]">100</p>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl bg-[#FEF9C3] px-3 py-2.5">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-[#854D0E]">
            <Info className="size-3.5" />
          </span>
          <p className="text-xs text-[#78350F]">
            <span className="font-bold">Important:</span> Only the highest slab
            achieved will be rewarded at the end of the campaign.
          </p>
        </div>

        <div className="space-y-3">
          {/* 30+ Units - Current Slab - Achieved */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 size-5 shrink-0 text-[#0D50D8]" />
                <div>
                  <p className="font-bold text-[#072A72]">30+ Units</p>
                  <p className="text-xs text-[#6B7280]">Current Slab</p>
                </div>
              </div>
              <Badge className="rounded-full border-0 bg-[#0BB35A] text-white">
                Achieved
              </Badge>
            </div>
            <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Reward :</span>
                <span className="font-semibold text-[#0D50D8]">
                  Every unit sold earns <strong>3 FlickPoints</strong>
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Reward Type :</span>
                <Badge
                  variant="secondary"
                  className="rounded-full border-0 bg-[#EFF6FF] font-semibold text-[#0D50D8]"
                >
                  FlickPoints
                </Badge>
              </div>
            </div>
          </div>

          {/* 20+ Units - Previous Slab - Achieved */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-[#072A72]">20+ Units</p>
                <p className="text-xs text-[#6B7280]">Previous Slab</p>
              </div>
              <Badge className="rounded-full border-0 bg-[#0BB35A] text-white">
                Achieved
              </Badge>
            </div>
            <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Reward :</span>
                <span className="font-semibold text-[#0D50D8]">
                  1000 FlickPoints
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Reward Type :</span>
                <Badge
                  variant="secondary"
                  className="rounded-full border-0 bg-[#EFF6FF] font-semibold text-[#0D50D8]"
                >
                  FlickPoints
                </Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Calculation :</span>
                <span className="font-semibold text-[#0D50D8]">
                  10 pts per unit
                </span>
              </div>
            </div>
          </div>

          {/* 10+ Units - Next Slab */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-[#072A72]">10+ Units</p>
                <p className="text-xs text-[#6B7280]">Next Slab</p>
              </div>
            </div>
            <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Reward :</span>
                <span className="font-semibold text-[#0D50D8]">
                  3,000 FlickPoints
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Reward Type :</span>
                <Badge
                  variant="secondary"
                  className="rounded-full border-0 bg-[#EFF6FF] font-semibold text-[#0D50D8]"
                >
                  FlickPoints
                </Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6B7280]">Calculation :</span>
                <span className="font-semibold text-[#0D50D8]">
                  30 pts per unit
                </span>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
