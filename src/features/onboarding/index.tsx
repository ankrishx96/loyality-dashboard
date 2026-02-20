import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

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
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleComplete}
          className="text-sm font-semibold text-white/80 hover:underline"
        >
          Skip
        </button>
      </div>

      {/* Only the center card area is the carousel */}
      <div className="min-h-[240px] overflow-hidden pt-4">
        <Carousel
          setApi={setApi}
          opts={{ align: "start", loop: false, dragFree: false }}
          className="mx-auto w-full max-w-sm"
        >
          <CarouselContent className="ml-0">
            {ONBOARDING_SLIDES.map((slide) => (
              <CarouselItem key={slide.id} className="pl-0">
                <div className="relative w-full overflow-hidden rounded-2xl border-0 bg-white/10 shadow-lg backdrop-blur-sm">
                  <Image
                    src={`/assets/${slide.card}.png`}
                    alt={slide.title}
                    width={400}
                    height={280}
                    className="h-auto w-full object-contain"
                    unoptimized
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Fixed below: dots, title, description, button — update by selectedIndex */}
      <div className="flex flex-1 flex-col items-center gap-6 pt-6">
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

        <div className="space-y-6 mt-auto w-full pt-2">
          <div className="space-y-2 text-center">
            <h2 className="text-3xl w-3/4 mx-auto font-bold text-white">
              {currentSlide.title}
            </h2>
            <p className="text-md w-3/4 mx-auto font-extralight text-white/90">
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
    </div>
  );
};
