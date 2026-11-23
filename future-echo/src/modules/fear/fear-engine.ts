import type { FearType } from "@/types/identity";

export function detectFearType(fear: string): FearType {
  const text = fear.toLowerCase();

  if (text.includes("never tried") || text.includes("regret") || text.includes("stuck")) {
    return "regret";
  }

  if (text.includes("fail") || text.includes("failure")) {
    return "failure";
  }

  if (text.includes("reject") || text.includes("judgment") || text.includes("judged")) {
    return "rejection";
  }

  if (text.includes("potential") || text.includes("wasted")) {
    return "wasted-potential";
  }

  if (text.includes("average") || text.includes("mediocre") || text.includes("invisible")) {
    return "mediocrity";
  }

  return "uncertainty";
}
