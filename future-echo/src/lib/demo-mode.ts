export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export const demoProfiles = {
  creator: {
    dream: "Create work people remember",
    fear: "Someone who never tried",
    path: "Creator",
    habit: "Creating",
    ageBracket: "25-34",
    archetype: "creator" as const,
    fearType: "uncertainty" as const,
    becomingStage: "commitment" as const,
    future: "brave" as const,
  },
  builder: {
    dream: "Build something meaningful",
    fear: "Someone who gave up",
    path: "Builder",
    habit: "Building",
    ageBracket: "25-34",
    archetype: "builder" as const,
    fearType: "failure" as const,
    becomingStage: "becoming" as const,
    future: "familiar" as const,
  },
  explorer: {
    dream: "Explore beyond certainty",
    fear: "Someone who settled",
    path: "Explorer",
    habit: "Exploring",
    ageBracket: "18-24",
    archetype: "explorer" as const,
    fearType: "uncertainty" as const,
    becomingStage: "exploration" as const,
    future: "waiting" as const,
  },
};