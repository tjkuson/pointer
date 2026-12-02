import type { Bracket, SpeakerBracket } from "./types";

export function isSpeakerBracket(bracket: Bracket): bracket is SpeakerBracket {
  return "minScore" in bracket;
}

export function scoresIn(bracket: Bracket): number[] {
  if (!isSpeakerBracket(bracket)) return [bracket.score];
  const { minScore, maxScore } = bracket;
  return Array.from({ length: maxScore - minScore + 1 }, (_, i) => minScore + i);
}

export function bracketLabel(bracket: Bracket): string {
  return isSpeakerBracket(bracket)
    ? `${String(bracket.minScore)} – ${String(bracket.maxScore)}`
    : String(bracket.score);
}

export interface ScoreOption {
  label: string;
  score: number;
}

const positionLabels: Partial<Record<number, readonly string[]>> = {
  3: ["Lower-end", "Middle", "Upper-end"],
  4: ["Lower-end", "Lower-middle", "Upper-middle", "Upper-end"],
  5: ["Lower-end", "Lower-middle", "Middle", "Upper-middle", "Upper-end"],
};

export function scoreOptions(
  bracket: SpeakerBracket,
  { isTop, isBottom }: { isTop: boolean; isBottom: boolean },
): ScoreOption[] {
  const inner = scoresIn(bracket).slice(isBottom ? 1 : 0, isTop ? -1 : undefined);
  const labels = positionLabels[inner.length] ?? inner.map(String);
  return [
    ...(isBottom ? [{ label: "Absolute min", score: bracket.minScore }] : []),
    ...inner.map((score, i) => ({ label: labels[i], score })),
    ...(isTop ? [{ label: "Absolute max", score: bracket.maxScore }] : []),
  ];
}
