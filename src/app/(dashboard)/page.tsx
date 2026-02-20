"use client";

import { HomeFeature } from "@/features/home";
import { Onboarding } from "@/features/onboarding";
import { onboardingStorage } from "@/utils/localStorageHelper";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    setShowOnboarding(!onboardingStorage.isOnboardingComplete());
  }, [mounted]);

  if (!mounted) {
    return null;
  }

  if (showOnboarding) {
    return (
      <Onboarding
        onComplete={() => {
          onboardingStorage.setOnboardingComplete();
          setShowOnboarding(false);
        }}
      />
    );
  }

  return <HomeFeature />;
}
