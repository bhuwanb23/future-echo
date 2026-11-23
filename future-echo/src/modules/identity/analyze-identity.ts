import type { UserProfile } from "@/types/experience";
import type { IdentityResult } from "@/types/identity";
import { detectArchetype } from "./archetype-engine";
import { detectFearType } from "@/modules/fear/fear-engine";
import { detectBecomingStage } from "@/modules/becoming/becoming-engine";

export interface IdentityEngine {
  analyze(profile: UserProfile): IdentityResult;
}

export const deterministicIdentityEngine: IdentityEngine = {
  analyze(profile) {
    return {
      archetype: detectArchetype(profile.dream, profile.path),
      fearType: detectFearType(profile.fear),
      becomingStage: detectBecomingStage(profile.habit),
    };
  },
};

export function analyzeIdentity(profile: UserProfile): IdentityResult {
  return deterministicIdentityEngine.analyze(profile);
}
