import type { UserProfile } from "@/types/experience";

export interface IdentityAnalysisResult {
  status: "queued";
  profile: UserProfile;
}

export function queueIdentityAnalysis(profile: UserProfile): IdentityAnalysisResult {
  return {
    status: "queued",
    profile,
  };
}
