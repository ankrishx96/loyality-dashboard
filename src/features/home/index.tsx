import { ActiveCampaignsCard } from "./active-campaigns-card";
import { Insights } from "./insights";
import { LeaderboardCard } from "./leaderboard-card";
import { OverviewCard } from "./overview-card";
import { PointsHistory } from "./points-history";
import { QuickWinsCard } from "./quick-wins-card";
import { RedeemCard } from "./redeem-card";

export const HomeFeature = () => {
  return (
    <div className="space-y-6 px-4 py-6">
      <OverviewCard />
      <RedeemCard />
      <ActiveCampaignsCard />
      <QuickWinsCard />
      {/* <LeaderboardCard /> */}
      <PointsHistory />
      {/* <Insights /> */}
    </div>
  );
};
