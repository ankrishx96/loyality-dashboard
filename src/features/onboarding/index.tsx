import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import clsx from "clsx";
import {
  Award,
  ChevronRight,
  ShoppingCart,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

function OnboardingCardIllustration({ card }: { card: string }) {
  const base =
    "w-[95%] shadow-xl mx-auto flex flex-col items-center justify-center px-4 py-5 bg-white/20 border border-white/10 rounded-2xl backdrop-blur-xl";

  switch (card) {
    case "earn":
      return (
        <div className={clsx(base, "relative flex-col gap-6")}>
          <div className="relative flex flex-col items-center gap-4 p-4">
            <div className="relative shadow-lg">
              <div className="rounded-[22px] bg-white shadow-lg flex items-center justify-center w-[110px] h-[110px]">
                <ShoppingCart className="size-17 text-[#0D50D8]" />
              </div>

              <div className="absolute -top-3 -right-3 shadow-lg">
                <div className="bg-linear-to-b from-[#FDC700] to-[#F0B100] rounded-md size-10 flex items-center justify-center">
                  <Sparkles className="size-5 text-white" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-2">
              <div
                className="rounded-xl bg-white/30 px-4 py-2 flex items-center justify-center backdrop-blur text-white font-semibold text-sm shadow-sm border border-white/40"
                style={{ minWidth: 78 }}
              >
                +50 Points
              </div>
              <div
                className="rounded-xl bg-white/30 px-4 py-2 flex items-center justify-center backdrop-blur text-white font-semibold text-sm shadow-sm border border-white/40"
                style={{ minWidth: 93 }}
              >
                +100 Points
              </div>
            </div>
          </div>
        </div>
      );
    case "campaigns":
      return (
        <div className={clsx(base, "relative flex-col gap-6")}>
          <div className="relative flex flex-col items-center gap-4 px-1 py-4">
            <div className="relative shadow-lg">
              <div className="rounded-[22px] bg-white shadow-lg flex items-center justify-center w-[110px] h-[110px]">
                <Target className="size-17 text-[#0D50D8]" />
              </div>

              <Badge className="px-2 py-1 absolute -top-3 -right-3 shadow-lg text-white text-xs font-semibold bg-linear-to-b from-[#FF8904] to-[#FF6900] rounded-full">
                2x BOOST
              </Badge>
            </div>
            <div className="flex gap-3 mt-2">
              <div
                className=" flex-col gap-1 rounded-xl bg-white/30 px-4 py-2 flex items-center justify-center backdrop-blur text-white font-semibold text-[15px] shadow-sm border border-white/40"
                style={{ minWidth: 78 }}
              >
                <span className="text-sm font-light"> Campaign A</span>
                <span className="text-sm font-semibold">Active</span>
              </div>
              <div
                className=" flex-col gap-1 rounded-xl bg-white/30 px-4 py-2 flex items-center justify-center backdrop-blur text-white font-semibold text-[15px] shadow-sm border border-white/40"
                style={{ minWidth: 93 }}
              >
                <span className="text-sm font-light"> Campaign B</span>
                <span className="text-sm font-semibold">Join Now</span>
              </div>
            </div>
          </div>
        </div>
      );
    case "progress":
      return (
        <div className={base}>
          <div className="w-full flex flex-col items-center gap-4">
            <div className="flex flex-col items-center w-full gap-3">
              <span className="text-[48px] leading-none font-bold text-white tracking-wide">
                12,<span className="tracking-widest">***</span>
              </span>
              <span className="mt-1 tex-base text-white">Total Points</span>
            </div>

            {/* Campaign Progress Bar */}
            <div className="w-full">
              <div className="bg-white/20 rounded-lg p-4 flex flex-col gap-2 items-start relative border border-white/10">
                <div className="flex w-full items-center justify-between text-sm">
                  <span className="text-white tracking-wider font-light">
                    Campaign Progress
                  </span>
                  <span className="text-white font-semibold">68%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/30 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-white/90 transition-all"
                    style={{ width: "68%" }}
                  />
                </div>
              </div>
            </div>

            {/* Stat Boxes */}
            <div className="w-full flex gap-3">
              <div className="flex-1 rounded-xl bg-white/15 shadow backdrop-blur px-3 py-4 border border-white/10">
                <div className="flex flex-col justify-center items-center gap-2">
                  <Zap className="text-[#FFDF20] size-5" />
                  <span className="text-white font-light text-xs leading-tight">
                    +3,450
                  </span>
                </div>
              </div>
              <div className="flex-1 rounded-xl bg-white/15 shadow backdrop-blur px-3 py-4 border border-white/10">
                <div className="flex flex-col justify-center items-center gap-2">
                  <Award className="text-[#7BF1A8] size-5" />
                  <span className="text-white font-light text-xs leading-tight">
                    Rank #47
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    case "leaderboard":
      return (
        <div className={base + "flex flex-col items-center gap-2"}>
          {/* Trophy Circle & User Rank */}
          <div className="relative flex flex-col items-center">
            <div className="flex items-center justify-center size-25 rounded-full bg-linear-to-br from-[#FDC700] to-[#F0B100] border-4 border-white shadow-lg">
              <Trophy className="text-white size-10" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white rounded-full shadow font-bold text-[#0D50D8] text-sm border border-blue-100">
              #47
            </div>
          </div>

          {/* Leaderboard List */}
          <div className="flex flex-col w-full mt-4 gap-3">
            {/* 1st Place */}
            <div className="flex items-center justify-between rounded-xl bg-white/20 p-3 border border-white/40  bg-linear-to-b from-[#FFDF204D] to-[#FDC7004D]">
              <div className="flex items-center gap-3">
                <div className="text-sm font-semibold shrink-0 h-8 w-8 rounded-md bg-[#FDC700] text-white flex items-center justify-center">
                  1
                </div>
                <span className="text-white font-light text-sm">
                  Amit Singh
                </span>
              </div>
              <span className="font-semibold text-white text-sm">15,230</span>
            </div>

            {/* 2nd Place */}
            <div className="flex items-center justify-between rounded-xl bg-white/20 p-3 border border-blue-200/25">
              <div className="flex items-center gap-3">
                <div className="text-sm font-semibold shrink-0 h-8 w-8 rounded-md bg-white/30 text-white flex items-center justify-center">
                  2
                </div>
                <span className="text-white font-light text-sm">
                  Priya Sharma
                </span>
              </div>
              <span className="font-semibold text-white/90 text-sm">
                14,890
              </span>
            </div>

            {/* 3rd Place */}
            <div className="flex items-center justify-between rounded-xl bg-white/20 p-3 border border-blue-200/25">
              <div className="flex items-center gap-3">
                <div className="text-sm font-semibold shrink-0 h-8 w-8 rounded-md bg-white/30 text-white flex items-center justify-center">
                  3
                </div>
                <span className="text-white font-light text-sm">Raj Patel</span>
              </div>
              <span className="font-semibold text-white/90 text-sm">
                13,450
              </span>
            </div>
          </div>
        </div>
      );
    default:
      return <div className={base} />;
  }
}

const ONBOARDING_SLIDES = [
  {
    id: 1,
    title: "Earn FlickPoints on Every Order",
    description:
      "Get rewarded for order quantities and product sales automatically",
    card: "earn",
    buttonLabel: "Next",
  },
  {
    id: 2,
    title: "Join Brand Campaigns to Earn More",
    description:
      "Participate in exclusive campaigns and multiply your earnings",
    card: "campaigns",
    buttonLabel: "Next",
  },
  {
    id: 3,
    title: "Track Your Progress in Real-Time",
    description:
      "See your earnings grow with dynamic progress bars and insights",
    card: "progress",
    buttonLabel: "Next",
  },
  {
    id: 4,
    title: "Compete & Win on Leaderboard",
    description:
      "Challenge other retailers and climb to the top for exclusive rewards",
    card: "leaderboard",
    buttonLabel: "Get Started",
  },
];

type OnboardingProps = {
  onComplete?: () => void;
};

export const Onboarding = ({ onComplete }: OnboardingProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleComplete = useCallback(() => {
    onComplete?.();
  }, [onComplete]);

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) return;
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  const isLast = selectedIndex === ONBOARDING_SLIDES.length - 1;
  const currentSlide = ONBOARDING_SLIDES[selectedIndex]!;

  return (
    <div className="fixed inset-0 z-500 flex flex-col bg-linear-to-b from-[#0D50D8] via-[#0D50D8] to-[#072A72] px-4 py-7">
      {/* Top: Skip */}
      <div className="flex shrink-0 justify-end">
        <Button
          variant={"link"}
          onClick={handleComplete}
          className="text-base font-semibold text-white/80"
        >
          Skip
        </Button>
      </div>

      {/* Center: carousel fills height so each slide can center its card vertically */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Carousel
          setApi={setApi}
          opts={{ align: "center", loop: false, dragFree: false }}
          className="h-full"
        >
          <CarouselContent>
            {ONBOARDING_SLIDES.map((slide) => (
              <CarouselItem
                key={slide.id}
                className="flex items-center justify-center"
              >
                <OnboardingCardIllustration card={slide.card} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Bottom: details (dots, title, description, button) */}
      <div className="flex shrink-0 flex-col items-center gap-3 pb-2 w-full">
        <div className="flex gap-2">
          {ONBOARDING_SLIDES.map((_, i) => (
            <span
              key={i}
              className={clsx(
                "rounded-full bg-white transition-all",
                i === selectedIndex ? "h-2 w-7" : "size-2 opacity-30",
              )}
              aria-hidden
            />
          ))}
        </div>

        <div className="space-y-2 w-full text-center">
          <h2 className="text-[28px] font-bold text-white px-2">
            {currentSlide.title}
          </h2>
          <p className="text-sm text-white/90 px-4">
            {currentSlide.description}
          </p>
        </div>

        <Button
          onClick={() => {
            if (isLast) {
              handleComplete();
            } else {
              api?.scrollNext();
            }
          }}
          className="w-full rounded-xl bg-white h-13! text-base font-semibold text-[#0D50D8] shadow-md hover:bg-white/95"
        >
          {currentSlide.buttonLabel} <ChevronRight className="size-5" />
        </Button>
      </div>
    </div>
  );
};
