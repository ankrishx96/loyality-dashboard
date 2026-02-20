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
    "w-[95%] shadow-xl mx-auto min-h-[280px] flex flex-col items-center justify-center px-4 py-7 bg-white/20 border border-white/10 rounded-2xl backdrop-blur-xl";

  switch (card) {
    case "earn":
      return (
        <div className={clsx(base, "relative flex-col gap-6")}>
          <div className="relative flex flex-col items-center gap-4">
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
                className="rounded-xl bg-white/30 px-4 py-2 flex items-center justify-center backdrop-blur text-white font-semibold text-[15px] shadow-sm border border-white/40"
                style={{ minWidth: 78 }}
              >
                +50 Points
              </div>
              <div
                className="rounded-xl bg-white/30 px-4 py-2 flex items-center justify-center backdrop-blur text-white font-semibold text-[15px] shadow-sm border border-white/40"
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
          <div className="relative flex flex-col items-center gap-4">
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
                <span className="text-xs font-light"> Campaign A</span>
                <span className="text-xs font-semibold">Active</span>
              </div>
              <div
                className=" flex-col gap-1 rounded-xl bg-white/30 px-4 py-2 flex items-center justify-center backdrop-blur text-white font-semibold text-[15px] shadow-sm border border-white/40"
                style={{ minWidth: 93 }}
              >
                <span className="text-xs font-light"> Campaign B</span>
                <span className="text-xs font-semibold">Join Now</span>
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
              <span className="text-[3rem] leading-none font-extrabold text-white tracking-wide">
                12,<span className="tracking-widest">***</span>
              </span>
              <span className="mt-1 tex-xs text-white font-light">
                Total Points
              </span>
            </div>

            {/* Campaign Progress Bar */}
            <div className="w-full">
              <div className="bg-white/20 rounded-lg p-4 flex flex-col gap-3 items-start relative border border-white/10">
                <div className="flex w-full items-center justify-between text-xs font-semibold">
                  <span className="text-white tracking-wider font-light">
                    Campaign Progress
                  </span>
                  <span className="text-white font-bold">68%</span>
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
                  <span className="text-white font-light text-xs  leading-tight">
                    +3,450
                  </span>
                </div>
              </div>
              <div className="flex-1 rounded-xl bg-white/15 shadow backdrop-blur px-3 py-4 border border-white/10">
                <div className="flex flex-col justify-center items-center gap-2">
                  <Award className="text-[#7BF1A8] size-5" />
                  <span className="text-white font-light text-xs  leading-tight">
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
        <div className={base + " flex flex-col items-center gap-4 py-6"}>
          {/* Trophy Circle & User Rank */}
          <div className="relative flex flex-col items-center">
            <div className="flex items-center justify-center size-30 rounded-full bg-linear-to-br from-[#FDC700] to-[#F0B100] border-4 border-white shadow-lg">
              <Trophy className="text-white size-14" />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white rounded-full shadow font-bold text-[#0D50D8] text-lg border border-blue-100">
              #47
            </div>
          </div>

          {/* Leaderboard List */}
          <div className="flex flex-col w-full mt-8 gap-3">
            {/* 1st Place */}
            <div className="flex items-center justify-between rounded-xl bg-white/20 p-4 border border-blue-200/25">
              <div className="flex items-center gap-3">
                <div className="shrink-0 h-8 w-8 rounded-md bg-[#FDC700] text-white flex items-center justify-center">
                  1
                </div>
                <span className="text-white font-light text-md">
                  Amit Singh
                </span>
              </div>
              <span className="font-semibold text-white text-md">15,230</span>
            </div>

            {/* 2nd Place */}
            <div className="flex items-center justify-between rounded-xl bg-white/20 p-4 border border-blue-200/25">
              <div className="flex items-center gap-3">
                <div className="shrink-0 h-8 w-8 rounded-md bg-white/30 text-white flex items-center justify-center">
                  2
                </div>
                <span className="text-white font-light text-md">
                  Priya Sharma
                </span>
              </div>
              <span className="font-semibold text-white/90 text-md">
                14,890
              </span>
            </div>

            {/* 3rd Place */}
            <div className="flex items-center justify-between rounded-xl bg-white/20 p-4 border border-blue-200/25">
              <div className="flex items-center gap-3">
                <div className="shrink-0 h-8 w-8 rounded-md bg-white/30 text-white flex items-center justify-center">
                  3
                </div>
                <span className="text-white font-light text-md">Raj Patel</span>
              </div>
              <span className="font-semibold text-white text-md">13,450</span>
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
    if (!onComplete) {
      window.location.href = "/loyality";
    }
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
    <div className="fixed inset-0 z-500 flex flex-col bg-linear-to-b from-[#0D50D8] via-[#0D50D8] to-[#072A72] p-9">
      {/* Top: Skip */}
      <div className="flex shrink-0 justify-end">
        <button
          type="button"
          onClick={handleComplete}
          className="text-lg font-semibold text-white/80 hover:underline"
        >
          Skip
        </button>
      </div>

      {/* Center: carousel fills height so each slide can center its card vertically */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <Carousel
          setApi={setApi}
          opts={{ align: "start", loop: false, dragFree: false }}
          className="mx-auto flex min-h-0 w-full max-w-sm flex-1 flex-col"
        >
          <CarouselContent className="ml-0 h-full">
            {ONBOARDING_SLIDES.map((slide) => (
              <CarouselItem key={slide.id} className="pl-0 h-full">
                <div className="relative flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden">
                  <OnboardingCardIllustration card={slide.card} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Bottom: details (dots, title, description, button) */}
      <div className="flex shrink-0 flex-col items-center gap-5 pb-2 w-full">
        <div className="flex gap-2">
          {ONBOARDING_SLIDES.map((_, i) => (
            <span
              key={i}
              className={clsx(
                "rounded-full bg-white transition-all",
                i === selectedIndex ? "h-2 w-7" : "size-2 opacity-30"
              )}
              aria-hidden
            />
          ))}
        </div>

        <div className="space-y-4 w-full text-center">
          <h2 className="text-3xl sm:text-3xl font-bold text-white px-2">
            {currentSlide.title}
          </h2>
          <p className="text-lg font-extralight text-white/90 px-4">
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
