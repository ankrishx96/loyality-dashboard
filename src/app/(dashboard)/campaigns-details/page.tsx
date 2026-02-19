"use client";

import { CampaignsDetailsFeature } from "@/features/campaigns-details";
import { useSearchParams } from "next/navigation";

export default function CampaignsDetailsPage() {
  const searchParams = useSearchParams();
  const campaignId = searchParams.get("id") ?? undefined;

  return <CampaignsDetailsFeature campaignId={campaignId} />;
}
