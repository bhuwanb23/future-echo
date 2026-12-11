"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useExperienceStore } from "@/stores/experience-store";
import { useFutureStore } from "@/stores/future-store";
import { useIdentityStore } from "@/stores/identity-store";
import { useProfileStore } from "@/stores/profile-store";
import { useLetterStore } from "@/stores/letter-store";
import { useAnalyticsStore } from "@/stores/analytics-store";
import { normalizeLetterContext } from "@/modules/letters/generate-letter";
import { generateLetter } from "@/modules/letters/generate-letter";
import { suggestPromise } from "./promise-generator";
import { validatePromise } from "./promise-evaluator";
import { createPromiseStar } from "./promise-star";
import { createCapsule, saveCapsule } from "./time-capsule";
import { SharedConstellation } from "@/components/narrative/shared-constellation";
import { COPY } from "@/content/copy";
import { PROMISE_STAR_HOLD_MS, PROMISE_LAUNCH_HOLD_MS } from "@/content/timing";

export function PromiseScene() {
  const setScene = useExperienceStore((state) => state.setScene);
  const selectedFuture = useFutureStore((state) => state.selectedFuture);
  const setPromise = useFutureStore((state) => state.setPromise);
  const archetype = useIdentityStore((state) => state.archetype);
  const fearType = useIdentityStore((state) => state.fearType);
  const becomingStage = useIdentityStore((state) => state.becomingStage);
  const profile = useProfileStore((state) => state.profile);
  const storedLetterContext = useLetterStore((state) => state.letterContext);
  const track = useAnalyticsStore((state) => state.track);

  const context = useMemo(
    () =>
      normalizeLetterContext(
        storedLetterContext ?? {
          dream: profile?.dream ?? "",
          fear: fearType ?? profile?.fear ?? "",
          archetype: archetype ?? "dreamer",
          becomingStage: becomingStage ?? "awakening",
          selectedFuture: selectedFuture ?? "waiting",
          path: profile?.path ?? "",
          habit: profile?.habit ?? "",
        },
      ),
    [storedLetterContext, profile, fearType, archetype, becomingStage, selectedFuture],
  );

  const [promiseText, setPromiseText] = useState("");
  const [stage, setStage] = useState<"question" | "star" | "capsule" | "launch">("question");
  const [issues, setIssues] = useState<string[]>([]);
  const [selectedDays, setSelectedDays] = useState<number | null>(null);

  const suggestion = suggestPromise(context);

  const starColor =
    selectedFuture === "familiar"
      ? "#6EE7FF"
      : selectedFuture === "brave"
        ? "#FFD166"
        : "#C084FC";

  const handleSuggest = () => {
    setPromiseText(suggestion);
    setIssues([]);
  };

  const handleSubmit = () => {
    const validation = validatePromise(promiseText);
    if (!validation.valid) {
      setIssues(validation.issues);
      return;
    }

    const star = createPromiseStar(promiseText.trim(), selectedFuture);
    setPromise({
      text: promiseText.trim(),
      future: selectedFuture ?? "waiting",
      createdAt: star.createdAt,
      reminderDate: "",
      sourceDream: context.dream,
      sourceFear: context.fear,
    });

    track("promise_created");
    track("promise_accepted");
    setIssues([]);
    setStage("star");

    window.setTimeout(() => setStage("capsule"), PROMISE_STAR_HOLD_MS);
  };

  const handleSelectDays = (days: number) => {
    setSelectedDays(days);
    track("capsule_date_selected");
  };

  const handleSeal = () => {
    if (!selectedDays) return;
    const letter = Object.values(generateLetter(context)).join("\n\n");
    const capsule = createCapsule(promiseText.trim(), selectedFuture ?? "waiting", letter, selectedDays);
    saveCapsule(capsule);
    setPromise({
      text: promiseText.trim(),
      future: selectedFuture ?? "waiting",
      createdAt: capsule.createdAt,
      reminderDate: capsule.reminderDate,
      sourceDream: context.dream,
      sourceFear: context.fear,
    });
    track("capsule_saved");
    setStage("launch");
    window.setTimeout(() => {
      track("experience_completed");
      setScene("finale");
    }, PROMISE_LAUNCH_HOLD_MS);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0B1020] px-6 py-16 text-white">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-8">
        {stage === "question" && (
          <>
            <div className="space-y-3 text-center">
              <h1 className="text-3xl font-semibold md:text-5xl">{COPY.promise.question}</h1>
              <p className="text-sm tracking-[0.2em] text-white/50 uppercase">{COPY.promise.helper}</p>
            </div>

            <SharedConstellation />

            <div className="w-full max-w-2xl space-y-4">
              <textarea
                value={promiseText}
                onChange={(event) => setPromiseText(event.target.value)}
                placeholder={COPY.promise.placeholder}
                maxLength={200}
                className="min-h-[120px] w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-lg outline-none transition focus:border-[#FFD166]"
              />
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleSuggest}
                  className="rounded-full border border-white/20 px-5 py-3 text-[10px] tracking-[0.25em] text-white/70 uppercase transition hover:border-white/50"
                >
                  {COPY.promise.suggest}
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="rounded-full bg-[#FFD166]/15 px-6 py-3 text-[10px] tracking-[0.25em] text-[#FFE3A3] uppercase transition hover:bg-[#FFD166]/25"
                >
                  {COPY.promise.submit}
                </button>
              </div>
              {issues.length > 0 && (
                <p className="text-center text-sm text-red-300/80">{issues.join(" ")}</p>
              )}
              <p className="text-center text-xs text-white/35">{COPY.promise.suggestionPrefix} {suggestion}</p>
            </div>
          </>
        )}

        {stage === "star" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-6"
          >
            <motion.div
              className="h-28 w-28 rounded-full"
              style={{ background: starColor, boxShadow: `0 0 80px ${starColor}` }}
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: [0.1, 1.5, 1], opacity: [0, 1, 1] }}
              transition={{ duration: 6, ease: "easeOut" }}
            />
            <p className="text-xl text-white/80">{COPY.promise.star}</p>
          </motion.div>
        )}

        {stage === "capsule" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex w-full max-w-2xl flex-col items-center gap-6"
          >
            <h2 className="text-2xl font-semibold">{COPY.promise.capsuleQuestion}</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {[30, 90, 365].map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => handleSelectDays(days)}
                  className={`rounded-full border px-6 py-3 text-sm uppercase tracking-[0.2em] transition ${
                    selectedDays === days
                      ? "border-[#FFD166]/80 bg-[#FFD166]/15 text-[#FFE3A3]"
                      : "border-white/20 text-white/70 hover:border-white/50"
                  }`}
                >
                  {days === 365 ? "1 Year" : `${days} Days`}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleSeal}
              disabled={!selectedDays}
              className="rounded-full bg-[#FFD166]/15 px-6 py-3 text-[10px] tracking-[0.25em] text-[#FFE3A3] uppercase transition hover:bg-[#FFD166]/25 disabled:opacity-40"
            >
              {COPY.promise.seal}
            </button>
          </motion.div>
        )}

        {stage === "launch" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-6"
          >
            <motion.div
              className="h-20 w-20 rounded-full"
              style={{ background: starColor, boxShadow: `0 0 60px ${starColor}` }}
              animate={{ y: [0, -120], opacity: [1, 0], scale: [1, 0.4] }}
              transition={{ duration: 6, ease: "easeIn" }}
            />
            <p className="text-xl text-white/80">{COPY.promise.launch}</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
