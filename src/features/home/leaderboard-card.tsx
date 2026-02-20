import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

export const LeaderboardCard = () => {
  const [selectedCampaign, setSelectedCampaign] =
    useState<string>("campaign-one");

  const {
    leaderboardPerformers,
    campaignSelectOptions,
    userRank,
    leaderboardUrl,
  } = useMemo(() => {
    return {
      leaderboardPerformers: [
        {
          rank: 1,
          name: "Sharma General Store",
          initial: "S",
          score: "2,850",
        },
        { rank: 2, name: "Patel Traders", initial: "P", score: "2,420" },
        { rank: 3, name: "Kumar Stores", initial: "K", score: "1,980" },
      ],
      campaignSelectOptions: [
        { value: "campaign-one", label: "Campaign One" },
        { value: "campaign-two", label: "Campaign Two" },
      ],
      userRank: undefined,
      leaderboardUrl: "/leaderboard",
    };
  }, []);

  return (
    <Card
      className="relative rounded-2xl border-0 gap-4 p-4 opacity-60 pointer-events-none before:content-[''] before:absolute before:inset-0 before:bg-white before:bg-opacity-60 before:rounded-2xl before:z-10"
      style={{ boxShadow: "0px 2px 8px 0px rgba(7, 42, 114, 0.08)" }}
    >
      <CardHeader className="flex flex-row items-center justify-between gap-0 p-0">
        <CardTitle className="text-lg font-bold text-[#072A72]">
          Top Performers
        </CardTitle>

        <Select value={selectedCampaign} onValueChange={setSelectedCampaign}>
          <SelectTrigger className="w-[130px] h-7! border-[#E8E8ED] shadow-none rounded-4xl bg-white text-slate-700">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {campaignSelectOptions.length === 0 ? (
              <SelectItem value="" disabled>
                No campaigns available
              </SelectItem>
            ) : (
              campaignSelectOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="space-y-3 p-0">
        <ul className="space-y-4">
          {leaderboardPerformers.map((item) => (
            <li key={item.rank} className="flex items-center gap-4">
              <span
                className={clsx(
                  "font-bold tabular-nums",
                  item.rank === 1
                    ? "text-[#FFB020]"
                    : item.rank === 2
                    ? "text-[#9CA3AF]"
                    : item.rank === 3
                    ? "text-[#CD7F32]"
                    : "text-slate-400"
                )}
              >
                #{item.rank}
              </span>
              <Avatar className="size-9 shrink-0 rounded-full bg-[#072A72]">
                <AvatarFallback className="bg-linear-to-b from-[#0D50D8] to-[#072A72] text-sm font-medium text-white">
                  {item.initial}
                </AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1 truncate text-[0.9rem] font-semibold text-[#072A72]">
                {item.name}
              </span>
              <span className="shrink-0 text-sm font-bold text-[#0D50D8]">
                {item.score}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-slate-200 pt-3">
          <p className="text-xs text-slate-600 space-x-1">
            <span>Your rank:</span>
            <span className="font-bold text-sm text-[#072A72]">
              #{userRank ? userRank : "--"}
            </span>
          </p>

          <Button
            variant="link"
            className="inline-flex items-center gap-0.5 text-sm font-semibold text-[#0D50D8] hover:underline px-0 h-auto"
            disabled
          >
            See full leaderboard
            <ChevronRight className="size-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
