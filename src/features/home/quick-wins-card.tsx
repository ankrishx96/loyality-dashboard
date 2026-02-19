import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Trophy } from "lucide-react";
import { useMemo } from "react";

export const QuickWinsCard = () => {
  const { quickWinsItems } = useMemo(() => {
    return {
      quickWinsItems: [
        {
          campaign: "Campaign One",
          program: "Program One",
          goal: "Buy 8 more units and get extra points!",
          current: 12,
          total: 20,
          points: 150,
        },
        {
          campaign: "Campaign Two",
          program: "Program One",
          goal: "Buy 7 more units and get extra points!",
          current: 13,
          total: 20,
          points: 150,
        },
      ],
    };
  }, []);

  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-[#072A72] px-4">Quick Wins</h2>
      <div className="space-y-4">
        {quickWinsItems.map((item) => {
          const progressPercent = (item.current / item.total) * 100;
          return (
            <Card
              key={item.campaign}
              className="rounded-2xl border-0 gap-3 p-4"
              style={{ boxShadow: "0px 2px 8px 0px rgba(7, 42, 114, 0.08)" }}
            >
              <CardContent className="space-y-3 p-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="px-2 py-1 font-semibold rounded-full border-[#0D50D8]/20 bg-[#F0F9FF] text-[#0D50D8]">
                    <Trophy className="mr-1 size-3.5" />
                    {item.campaign}
                  </Badge>
                  <Badge className="px-2 py-1 font-semibold rounded-full border-[#ED8301]/31 bg-[#FFFAF3] text-[#ED8301]">
                    {item.program}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-[#072A72]">{item.goal}</p>
                  <Progress
                    value={progressPercent}
                    className="h-2 bg-[#E5E7EB] [&>div]:bg-linear-to-b [&>div]:from-[#0D50D8] [&>div]:to-[#072A72] [&>div]:rounded-full"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">
                      {item.current} / {item.total}
                    </span>
                    <span className="font-semibold text-[#0BB35A]">
                      {item.points > 0
                        ? `+${item.points} pts`
                        : `${item.points} pts`}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};
