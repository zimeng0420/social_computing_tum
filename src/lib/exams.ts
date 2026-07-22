// "Exam" dimension for the Social Computing deck. A card cites either a real
// past exam (SS20 / RT20 / ET21 + problem number) or the lecture topic it comes
// from (e.g. "Cent"). The homepage "By exam" view groups cards by these codes.

export const EXAM_NAMES: Record<string, string> = {
  // Real past exams (crown jewels)
  SS20: "📝 Endterm SS2020 (10 Aug 2020)",
  RT20: "📝 Retake 2020 (5 Oct 2020)",
  ET21: "📝 Endterm SS2021 (23 Jul 2021)",
  // Lecture topics
  Ctx: "Social & Mobile Context",
  SG: "Social Games & Gamification",
  SM: "Social Media & Semantic Web",
  Dense: "SNA — Dense Subnetworks",
  Cent: "SNA — Centrality",
  MClust: "Metric Clustering & GMM",
  GClust: "SNA — Graph Clustering",
  CN: "Complex Networks",
  SRTS: "Social Relations in Time & Space",
  SSP: "Social Signal Processing",
  GT: "Game Theory Basics",
};

const KNOWN = Object.keys(EXAM_NAMES);
// Longest-first so "MClust" matches before a hypothetical "M".
const EXAM_CODE = new RegExp(`^(${[...KNOWN].sort((a, b) => b.length - a.length).join("|")})\\b`);

/** Exam/topic code from a source string ("RT20 P3.2" -> "RT20"), or null. */
export function examOf(source: string): string | null {
  const m = source.match(EXAM_CODE);
  return m ? m[1] : null;
}

/** The label without the code ("RT20 P3.2" -> "P3.2"). */
export function labelOf(source: string): string {
  return source.replace(EXAM_CODE, "").trim();
}
