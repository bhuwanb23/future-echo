"use client";

import { useEffect, useMemo } from "react";
import { useExperienceStore } from "@/stores/experience-store";
import { useProfileStore } from "@/stores/profile-store";
import { useIdentityStore } from "@/stores/identity-store";
import { analyzeIdentity } from "@/modules/identity/analyze-identity";
import { createConstellation } from "@/modules/identity/create-constellation";
import { ConstellationCanvas } from "@/components/constellation/constellation-canvas";
import { IdentityReveal } from "@/components/constellation/identity-reveal";
import { COPY } from "@/content/copy";

const visualFor = (type: "dream" | "fear" | "habit" | "path") => {
  switch (type) {
    case "dream":
      return { color: "#FFD166", size: 64 };
    case "fear":
      return { color: "#FF7A7A", size: 48 };
    case "habit":
      return { color: "#6EE7FF", size: 48 };
    case "path":
      return { color: "#C084FC", size: 48 };
  }
};

export function ConstellationScene() {
  const profile = useProfileStore((state) => state.profile);
  const setIdentity = useIdentityStore((state) => state.setIdentity);
  const identityArchetype = useIdentityStore((state) => state.archetype);
  const identityFearType = useIdentityStore((state) => state.fearType);
  const setScene = useExperienceStore((state) => state.setScene);

  const analysis = useMemo(() => (profile ? analyzeIdentity(profile) : null), [profile]);
  const nodes = useMemo(
    () =>
      profile
        ? createConstellation(profile).map((node) => ({
            ...node,
            ...visualFor(node.type),
          }))
        : [],
    [profile],
  );

  useEffect(() => {
    if (!analysis) return;
    if (
      identityArchetype === analysis.archetype &&
      identityFearType === analysis.fearType
    ) {
      return;
    }

    setIdentity(analysis.archetype, analysis.fearType, analysis.becomingStage);
  }, [analysis, identityArchetype, identityFearType, setIdentity]);

  if (!profile || !analysis) {
    return (
      <section className="relative flex min-h-screen items-center justify-center bg-[#0B1020] px-6 text-center">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl font-semibold md:text-6xl">{COPY.constellation.missingHeadline}</h1>
          <button
            onClick={() => setScene("reflection")}
            className="rounded-full border border-white/20 px-6 py-3 text-sm tracking-[0.2em] uppercase transition hover:border-cyan-200 hover:text-cyan-100"
          >
            {COPY.constellation.back}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen bg-[#0B1020] px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-3 text-center text-4xl font-semibold md:text-6xl">
          {COPY.constellation.headline}
        </h1>
        <p className="mb-10 text-center text-lg opacity-80">
          {COPY.constellation.body}
        </p>

        <ConstellationCanvas nodes={nodes} />

        <IdentityReveal identity={analysis} />

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => setScene("fracture")}
            className="rounded-full border border-cyan-200/40 px-8 py-4 text-sm tracking-[0.2em] uppercase transition hover:bg-cyan-200/10"
          >
            {COPY.constellation.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
