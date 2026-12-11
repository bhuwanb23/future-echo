import type { Archetype } from "@/types/identity";

/**
 * Stage 1 narrative fixtures for the Waiting Room: the titles of the lives
 * that were not chosen, and the Forgotten Future's lines.
 */

export const MEMORY_FRAGMENT_TITLES: Record<Archetype, string[]> = {
  dreamer: [
    "Unwritten Book",
    "Unsent Message",
    "Empty Stage",
    "Unused Ticket",
    "Closed Journal",
    "Abandoned Blueprint",
    "Unfinished Song",
    "Unopened Letter",
    "Blank Canvas",
    "Unbuilt Treehouse",
  ],
  builder: [
    "Abandoned Venture",
    "Unlaunched Product",
    "Draft Business Plan",
    "Unopened Office",
    "Unsent Investor Email",
    "Empty Roadmap",
    "Unbuilt Prototype",
    "Closed Notebook",
    "Unfinished Pitch",
    "Vacant Storefront",
  ],
  creator: [
    "Unfinished Manuscript",
    "Blank Gallery Wall",
    "Unpublished Ideas",
    "Unsent Pitch",
    "Half-built Portfolio",
    "Closed Sketchbook",
    "Nameless Draft",
    "Empty Stage",
    "Unfinished Film",
    "Unwritten Ending",
  ],
  explorer: [
    "Unused Passport",
    "Untaken Path",
    "Unknown Map",
    "Unbooked Flight",
    "Unpacked Bag",
    "Unlearned Language",
    "Unwalked Street",
    "Unsent Postcard",
    "Empty Train Platform",
    "Closed Atlas",
  ],
  seeker: [
    "Unanswered Question",
    "Unread Book",
    "Unfinished Pilgrimage",
    "Silent Altar",
    "Unwritten Truth",
    "Empty Classroom",
    "Closed Notebook",
    "Unasked Question",
    "Unfound Answer",
    "Unopened Door",
  ],
  caregiver: [
    "Unwritten Letter",
    "Empty Chair",
    "Unsaid Thank You",
    "Unmade Meal",
    "Unvisited Home",
    "Closed Guestbook",
    "Unfinished Quilt",
    "Unsent Invitation",
    "Quiet Kitchen",
    "Open Hand",
  ],
  rebuilder: [
    "Unfinished Foundation",
    "Closed Blueprint",
    "Unsent Apology",
    "Empty Lot",
    "Unbuilt Bridge",
    "Unopened Toolbox",
    "Unfinished Garden",
    "Blank Page",
    "Unstarted Rebuild",
    "Quiet Workshop",
  ],
};

export const FORGOTTEN_FUTURE_DIALOGUE = [
  {
    id: "more-time",
    lines: ["I remember when I thought there would be more time."],
  },
  {
    id: "stopped-choosing",
    lines: [
      "I never chose to abandon my future.",
      "I simply stopped choosing it.",
    ],
  },
  {
    id: "slowly-stopped",
    lines: [
      "The life I imagined didn't disappear because it was impossible.",
      "It disappeared because I slowly stopped becoming the person capable of reaching it.",
    ],
  },
] as const;

export const LIGHT_DIALOGUE = {
  go: "Go.",
  reason: "They know something I never learned.",
} as const;
