"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function ExperimentExposure({ experiment, variant }: { experiment: string; variant: string }) {
  useEffect(() => {
    trackEvent("experiment_exposure", { experiment, variant });
  }, [experiment, variant]);
  return null;
}
