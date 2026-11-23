import type { Archetype } from "@/types/identity";
import type {
  MemoryFragmentData,
  MemoryFragmentPosition,
} from "@/types/waiting";

const fragmentTitles: Record<Archetype, string[]> = {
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
    "Untaken Journey",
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

const placements: MemoryFragmentPosition[] = [
  { x: 9, y: 24 },
  { x: 22, y: 53 },
  { x: 80, y: 26 },
  { x: 75, y: 60 },
  { x: 11, y: 74 },
  { x: 68, y: 78 },
  { x: 36, y: 16 },
  { x: 55, y: 84 },
  { x: 7, y: 42 },
  { x: 79, y: 44 },
];

export function createMemoryFragments(
  archetype: Archetype,
): MemoryFragmentData[] {
  const titles = fragmentTitles[archetype];

  return titles.map((title, index) => ({
    id: `${archetype}-${index}`,
    title,
    opacity: 0.24 + (index % 4) * 0.04,
    position: placements[index],
    lifetime: 14 + (index % 5) * 2,
  }));
}
