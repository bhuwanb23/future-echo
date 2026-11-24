import { useFutureStore } from "@/stores/future-store";
import { useIdentityStore } from "@/stores/identity-store";
import { useProfileStore } from "@/stores/profile-store";
import { useLetterStore } from "@/stores/letter-store";
import { DEMO_MODE, demoProfiles } from "@/lib/demo-mode";

const KEY = "future-echo-progress";

export function saveProgress() {
  if (typeof window === "undefined") return;
  const data = {
    selectedFuture: useFutureStore.getState().selectedFuture,
    promise: useFutureStore.getState().promise,
    archetype: useIdentityStore.getState().archetype,
    fearType: useIdentityStore.getState().fearType,
    becomingStage: useIdentityStore.getState().becomingStage,
    profile: useProfileStore.getState().profile,
    letterContext: useLetterStore.getState().letterContext,
  };
  window.localStorage.setItem(KEY, JSON.stringify(data));
}

export function loadProgress() {
  if (typeof window === "undefined") return;
  const raw = window.localStorage.getItem(KEY);
  if (!raw && DEMO_MODE) {
    const profile = demoProfiles.creator;
    useFutureStore.getState().selectFuture(profile.future);
    useIdentityStore.getState().setIdentity(profile.archetype, profile.fearType, profile.becomingStage);
    useProfileStore.getState().setProfile({
      dream: profile.dream,
      fear: profile.fear,
      path: profile.path,
      habit: profile.habit,
      ageBracket: profile.ageBracket,
    });
    return;
  }
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    if (data.selectedFuture) useFutureStore.getState().selectFuture(data.selectedFuture);
    if (data.promise) useFutureStore.getState().setPromise(data.promise);
    if (data.archetype || data.fearType || data.becomingStage) {
      useIdentityStore.getState().setIdentity(
        data.archetype ?? "dreamer",
        data.fearType ?? "uncertainty",
        data.becomingStage ?? "awakening",
      );
    }
    if (data.profile) useProfileStore.getState().setProfile(data.profile);
    if (data.letterContext) useLetterStore.getState().setLetterContext(data.letterContext);
  } catch {
    // Ignore corrupt autosave data.
  }
}