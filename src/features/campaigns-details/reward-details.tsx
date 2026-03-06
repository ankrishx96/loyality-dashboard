import { Badge } from "@/components/ui/badge";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import { CircleCheck, Info } from "lucide-react";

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
  shadowClass: string;
  rowValueColor: string;
  rowLabelColor: string;
  rows: SlabRowUi[];
};

const ROLE_SUBTITLE: Record<SlabRole, string> = {
  current: "Current Slab",
  previous: "Previous Slab",
  next: "Next Slab",
};

const ROLE_BG: Record<SlabRole, string> = {
  current: "bg-white",
  previous: "bg-[#EAF5FF]",
  next: "bg-[#FAFAFA]",
};

const ROLE_ROW_BG: Record<SlabRole, string> = {
  current: "bg-[#EFF6FF]",
  previous: "bg-[#F0F8FF]",
  next: "bg-[#F0F8FF]",
};

const ROLE_ROW_VALUE_COLOR: Record<SlabRole, string> = {
  current: "text-[#072A72]",
  previous: "text-[#072A7299]",
  next: "text-[#072A72]",
};

const ROLE_ROW_LABEL_COLOR: Record<SlabRole, string> = {
  current: "text-[#6B7280]",
  previous: "text-[#6B728099]",
  next: "text-[#6B7280]",
};

function slabToUi(
  slab: Slab,
  role: SlabRole,
  currentSlab: Slab | null,
  achievement: number,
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
    shadowClass: isCurrent ? "drop-shadow-xl" : "shadow-none",
    bgClass: ROLE_BG[role],
    rowValueColor: ROLE_ROW_VALUE_COLOR[role],
    rowLabelColor: ROLE_ROW_LABEL_COLOR[role],
    rows: [
      {
        label: "Reward :",
        value:
          slab.calculationText ?? `${slab.rewardQuantity} ${slab.rewardName}`,
        rowBg: ROLE_ROW_BG[role],
      },
      {
        label: "Reward Type :",
        value: slab.rewardName ?? "—",
        rowBg: ROLE_ROW_BG[role],
      },
    ],
  };
}

function mapSlabsToUi(
  slabs: Slab[],
  role: SlabRole,
  currentSlab: Slab | null,
  achievement: number,
): SlabUi[] {
  return slabs.map((s) => slabToUi(s, role, currentSlab, achievement));
}

function SlabCard({ slab }: { slab: SlabUi }) {
  return (
    <div
      className={`rounded-2xl border ${slab.borderClass} ${slab.bgClass} px-6 py-5 ${slab.shadowClass} space-y-3`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          {slab.showIcon && (
            <div className="flex items-center justify-center bg-[#0D50D8] size-10 rounded-xl shrink-0">
              <CircleCheck className="size-4 text-white" />
            </div>
          )}
          <div>
            <p className="font-semibold text-base text-[#072A72]">
              {slab.title}
            </p>
            <p className="text-sm text-[#000000]">{slab.subtitle}</p>
          </div>
        </div>
        {slab.badge === "Achieved" && (
          <Badge className="text-xs rounded-full border-0 bg-[#0BB35A] text-white px-2 py-0.5 font-normal shrink-0">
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
            <span className={`font-semibold text-xs ${slab.rowLabelColor}`}>
              {row.label}
            </span>
            <span className={`font-bold text-xs ${slab.rowValueColor}`}>
              {row.value
                .split(/(\*\*.*?\*\*)/g)
                .map((part: string, i: number) =>
                  part.startsWith("**") && part.endsWith("**") ? (
                    <strong key={i}>{part.slice(2, -2)}</strong>
                  ) : (
                    part
                  ),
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
  console.log(data);

  const achievement = Number(data?.achievement ?? 0);
  const allSlabs: Slab[] = Array.isArray(data?.allSlabs) ? data.allSlabs : [];

  // Sort once so slab grouping works even if API order changes.
  const allSlabsSorted = [...allSlabs].sort(
    (a, b) => a.slabStartPercentage - b.slabStartPercentage,
  );

  // Current slab is the highest crossed threshold.
  const currentSlab =
    allSlabsSorted.filter((s) => s.slabStartPercentage <= achievement).at(-1) ??
    null;

  const currentArr = currentSlab ? [currentSlab] : [];
  const previousArr = currentSlab
    ? allSlabsSorted
        .filter((s) => s.slabStartPercentage < currentSlab.slabStartPercentage)
        .sort((a, b) => b.slabStartPercentage - a.slabStartPercentage)
    : [];
  const nextArr = allSlabsSorted
    .filter((s) => s.slabStartPercentage > achievement)
    .sort((a, b) => a.slabStartPercentage - b.slabStartPercentage);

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
    <Drawer open={open} onOpenChange={toggle}>
      <DrawerContent>
        <div className="no-scrollbar overflow-y-auto px-5 pb-5 space-y-4 mt-6">
          <div className="grid grid-cols-2 gap-3">
            {summaryCards.map((card, i) => (
              <div key={i} className={`rounded-xl ${card.bg} p-3`}>
                <p className="text-xs font-medium text-[#6B7280]">
                  {card.label}
                </p>
                <p className={`text-base font-bold ${card.valueColor}`}>
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-[#FFEFD3] p-3">
            <Info className="size-3.5 shrink-0 mt-0.5" />
            <p className="text-xs text-[#333333]">
              <span className="font-bold">Important:</span> Only the highest
              slab achieved will be rewarded at the end of the campaign.
            </p>
          </div>

          <div className="space-y-3">
            {slabs.map((slab, i) => (
              <SlabCard key={`${slab.title}-${i}`} slab={slab} />
            ))}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
