import { ExperienceErrorBoundary } from "@/components/narrative/experience-error-boundary";
import { ExperienceOrchestrator } from "@/components/narrative/experience-orchestrator";

export default function Home() {
  return (
    <ExperienceErrorBoundary>
      <ExperienceOrchestrator />
    </ExperienceErrorBoundary>
  );
}