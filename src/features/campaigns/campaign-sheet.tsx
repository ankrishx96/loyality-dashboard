import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { CircleCheck, Lock, Target, X } from "lucide-react";
import type { ProgramDetails as ProgramDetailsData } from "./campaigns-card";
import { Badge } from "@/components/ui/badge";

interface CampaignSheetProps {
  open: boolean;
  toggle: () => void;
  data: ProgramDetailsData;
}

const qualifyItems = [
  "Campaign unlocks immediately",
  "All rewards credited instantly",
  "Join the leaderboard",
] as const;

export const CampaignSheet: React.FC<CampaignSheetProps> = ({
  open,
  toggle,
  data,
}) => {
  const { label, current, target } = data;

  const remaining = Math.max(0, target - current);
  const progressPercent = target > 0 ? (current / target) * 100 : 0;

  return (
    <Sheet open={open} onOpenChange={toggle}>
      <SheetContent
        side="bottom"
        className="rounded-t-2xl border-0 px-4 pb-8 pt-2 max-h-[88vh] flex flex-col [&>button]:hidden"
      >
        <div className="mx-auto mb-2 h-1 w-10 shrink-0 rounded-full bg-slate-300" />

        <SheetHeader className="flex flex-row items-start justify-between gap-4 p-0">
          <SheetTitle className="text-lg font-bold text-[#072A72]">
            {label}
          </SheetTitle>
          <Button
            variant="ghost"
            onClick={toggle}
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="size-4" />
          </Button>
        </SheetHeader>

        {true ? (
          <>
            <Badge className="flex items-center w-full justify-center rounded-md bg-[#D4F3DA] text-[#0A9455] gap-2 text-base font-normal shadow-none">
              <CircleCheck className="size-4!" />
              <div>
                <span className="text-[0.9rem] font-semibold">
                  Qualifier achieved
                </span>
                <span className="mx-1 text-[#10B981] font-normal">—</span>
                <span className="text-[0.9rem] font-light">
                  you’re eligible.
                </span>
              </div>
            </Badge>

            <div className="space-y-2">
              <Progress
                value={progressPercent}
                className="h-4 bg-[#FFE4CC] [&>div]:bg-linear-to-b [&>div]:from-[#82ABFF] [&>div]:to-[#0D50D8]"
              />
              <div className="flex items-center justify-between text-[#072A72] text-[0.9rem] font-semibold">
                <span>Program Qualifier Progress</span>
                <span className="text-xs font-semibold">
                  {current}/{target}
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 bg-[#F6F6F6] rounded-md px-4 py-3 mb-2">
                <span className="flex items-center justify-center">
                  <Target className="size54 text-[#0BB35A]" />
                </span>
                <span className="text-[#072A72] text-lg font-normal">
                  Consistent billing across 3 months
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="text-xs text-slate-600">
              Achieve ANY/ALL of the qualifiers to unlock this incentive.
            </p>

            {/* Qualification card */}
            <div className="rounded-xl bg-linear-to-b from-[#FFF7ED] to-[#FFEDD5] p-4">
              <div className="flex flex-col gap-3">
                <div className="inline-flex items-center gap-2">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-[#FFB020] to-[#F59E0B]  text-white">
                    <Lock className="size-4" />
                  </span>

                  <h4 className="font-semibold text-[#072A72]">
                    Qualification Required
                  </h4>
                </div>

                <div className="min-w-0 flex-1  bg-white rounded-xl p-2 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#072A72]">
                      Sell XYZ units
                    </p>

                    <span className="text-xs font-semibold text-[#FFB020]">
                      {current}/{target}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <Progress
                      value={progressPercent}
                      className="h-2 bg-[#FFE4CC] [&>div]:bg-linear-to-b [&>div]:from-[#FFB020] [&>div]:to-[#F59E0B]"
                    />

                    {remaining > 0 && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#FFB020]">
                          {remaining} more{" "}
                          <span className="text-[#6B7280] font-light">
                            to qualify
                          </span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* When you qualify */}
            <div className="rounded-xl bg-[#F9FAFB] p-4 space-y-2">
              <h4 className="font-semibold text-[#072A72]">
                When you qualify:
              </h4>

              <ul className="space-y-2 text-[0.8rem] text-[#6B7280]">
                {qualifyItems.map((item) => (
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-[#0D50D8]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
