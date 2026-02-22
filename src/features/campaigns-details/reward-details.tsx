import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { CircleCheck, Info, X } from "lucide-react";

type Slab = {
  slabId: number;
  slabStartPercentage: number;
  calculationText?: string;
  rewardQuantity?: number;
  rewardName?: string;
  [key: string]: unknown;
};

type SlabRole = "current" | "previous" | "next";

type SlabRowUi = { label: string; value: string; rowBg: string };

type SlabUi = {
  title: string | number;
  subtitle: string | undefined;
  badge: string;
  isCurrent: boolean;
  showIcon: boolean;
  borderClass: string;
  bgClass: string;
  rows: SlabRowUi[];
};

const ROLE_SUBTITLE: Record<SlabRole, string> = {
  current: "Current Slab",
  previous: "Previous Slab",
  next: "Next Slab",
};

const ROLE_BG: Record<SlabRole, string> = {
  current: "bg-white",
  previous: "bg-sky-50",
  next: "bg-slate-100",
};

function slabToUi(
  slab: Slab,
  role: SlabRole,
  currentSlab: Slab | null,
  achievement: number
): SlabUi {
  const isCurrent = role === "current";
  const achieved =
    currentSlab != null &&
    (slab.slabStartPercentage <= achievement ||
      slab.slabId === currentSlab.slabId);

  return {
    title: slab.slabStartPercentage,
    subtitle: ROLE_SUBTITLE[role],
    badge: achieved ? "Achieved" : "Locked",
    isCurrent,
    showIcon: isCurrent,
    borderClass: isCurrent ? "border-[#0042C9]" : "border-slate-200",
    bgClass: ROLE_BG[role],
    rows: [
      {
        label: "Reward :",
        value:
          slab.calculationText ?? `${slab.rewardQuantity} ${slab.rewardName}`,
        rowBg: "bg-[#F0F8FF]",
      },
      {
        label: "Reward Type :",
        value: slab.rewardName ?? "—",
        rowBg: "bg-[#EFF6FF]",
      },
    ],
  };
}

function mapSlabsToUi(
  slabs: Slab[],
  role: SlabRole,
  currentSlab: Slab | null,
  achievement: number
): SlabUi[] {
  return slabs.map((s) => slabToUi(s, role, currentSlab, achievement));
}

function SlabCard({ slab }: { slab: SlabUi }) {
  return (
    <div
      className={`rounded-xl border ${slab.borderClass} ${slab.bgClass} p-4 shadow-sm space-y-3`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          {slab.showIcon && (
            <div className="flex items-center justify-center bg-[#0D50D8] size-10 rounded-xl shrink-0">
              <CircleCheck className="size-4 text-white" />
            </div>
          )}
          <div>
            <p className="font-bold text-[#072A72]">{slab.title}</p>
            <p className="text-sm text-[#000000]">{slab.subtitle}</p>
          </div>
        </div>
        {slab.badge === "Achieved" && (
          <Badge className="rounded-full border-0 bg-[#0BB35A] text-white px-3 py-1 font-normal shrink-0">
            {slab.badge}
          </Badge>
        )}
      </div>
      <div className="space-y-2">
        {slab.rows.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className={`flex justify-between text-sm ${row.rowBg} p-3 rounded-md`}
          >
            <span className="text-[#6B7280] font-semibold">{row.label}</span>
            <span className="font-semibold text-[#072A72]">
              {row.value
                .split(/(\*\*.*?\*\*)/g)
                .map((part: string, i: number) =>
                  part.startsWith("**") && part.endsWith("**") ? (
                    <strong key={i}>{part.slice(2, -2)}</strong>
                  ) : (
                    part
                  )
                )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RewardDetails({
  open,
  toggle,
  data,
}: {
  open: boolean;
  toggle: () => void;
  data: any;
}) {
  const achievement = data?.achievement;
  const allSlabs: Slab[] = data?.allSlabs ?? [];
  const idx = allSlabs.findIndex((s) => s.slabStartPercentage === achievement);
  const currentSlab = idx >= 0 ? allSlabs[idx] : null;

  const currentArr = currentSlab ? [currentSlab] : [];
  const previousArr = idx >= 0 ? allSlabs.slice(idx + 1) : [];
  const nextArr = idx >= 0 ? allSlabs.slice(0, idx) : allSlabs;

  const slabs: SlabUi[] = [
    ...mapSlabsToUi(currentArr, "current", currentSlab, achievement),
    ...mapSlabsToUi(previousArr, "previous", currentSlab, achievement),
    ...mapSlabsToUi(nextArr, "next", currentSlab, achievement),
  ];

  const summaryCards = [
    {
      label: "Current Slab",
      value: currentSlab ? currentSlab.slabStartPercentage : achievement,
      bg: "bg-[#F0F5FF]",
      valueColor: "text-[#0D50D8]",
    },
    {
      label: "FlickPoints Earned",
      value: data?.rewardsAchieved,
      bg: "bg-[#DCFCE7]",
      valueColor: "text-[#0BB35A]",
    },
  ];

  return (
    <Sheet open={open} onOpenChange={toggle}>
      <SheetContent
        side="bottom"
        className="rounded-t-2xl border-0 px-4 pb-8 pt-2 max-h-[88vh] flex flex-col overflow-y-auto [&>button]:hidden"
      >
        <div className="mx-auto my-2 h-2 w-20 shrink-0 rounded-full bg-[#ECEFF4]" />

        <div className="absolute top-2 right-4">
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
          {summaryCards.map((card, i) => (
            <div key={i} className={`rounded-xl ${card.bg} p-3`}>
              <p className="text-xs font-medium text-[#6B7280]">{card.label}</p>
              <p className={`text-lg font-bold ${card.valueColor}`}>
                {card.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2 rounded-xl bg-[#FFEFD3] px-3 py-2.5">
          <Info className="size-4 shrink-0 mt-0.5" />
          <p className="text-sm text-[#333333]">
            <span className="font-bold">Important:</span> Only the highest slab
            achieved will be rewarded at the end of the campaign.
          </p>
        </div>

        <div className="space-y-3">
          {slabs.map((slab, i) => (
            <SlabCard key={`${slab.title}-${i}`} slab={slab} />
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
