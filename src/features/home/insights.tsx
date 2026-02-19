import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import clsx from "clsx";
import { useCallback, useEffect, useMemo, useState } from "react";
import Icon from "@/components/common/Icon";
import type { IconName } from "lucide-react/dynamic";

const slideConfig = {
  success: "bg-linear-to-b from-[#0BB35A] to-[#008940]",
  warning: "bg-linear-to-b from-[#FFB020] to-[#ED8301]",
  error: "bg-linear-to-b from-[#F54900] to-[#DB490A]",
};

export const Insights = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const { insightSlides } = useMemo(() => {
    return {
      insightSlides: [
        {
          text: "You're in the Top 10! Keep going to win rewards.",
          icon: "sparkles",
          bg: slideConfig.success,
        },
        {
          text: "Earn 2x points on your next order.",
          icon: "trophy",
          bg: slideConfig.warning,
        },
        {
          text: "Redeem points for gift cards and more.",
          icon: "gift",
          bg: slideConfig.error,
        },
      ],
    };
  }, []);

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

  return (
    <Card className="relative overflow-hidden rounded-2xl border-0 gap-0 p-0 shadow-lg">
      <CardContent className="p-0">
        <Carousel
          setApi={setApi}
          opts={{ align: "start", loop: true, dragFree: false }}
          className="w-full"
        >
          <CarouselContent className="m-0">
            {insightSlides.map((slide, index) => (
              <CarouselItem key={index} className="p-0">
                <div
                  className={clsx(
                    "flex min-h-full w-full gap-4 px-5 py-6",
                    slide.bg
                  )}
                >
                  <Icon
                    name={slide.icon as IconName}
                    className="size-8 text-white"
                  />
                  <p className="flex-1 text-md text-white">{slide.text}</p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-1.5 py-2">
            {insightSlides.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to insight ${index + 1}`}
                onClick={() => api?.scrollTo(index)}
                className={clsx(
                  "rounded-full transition-colors",
                  index === selectedIndex
                    ? "h-1.5 w-7 bg-white"
                    : "size-1.5 bg-white/60 hover:bg-white/80"
                )}
              />
            ))}
          </div>
        </Carousel>
      </CardContent>
    </Card>
  );
};
