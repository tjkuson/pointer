import { isSpeakerBracket } from "./brackets";
import { scales } from "./data/scales";
import type { ScaleType } from "./types";

interface SearchBounds {
  bestIndex: number;
  worstIndex: number;
}

export type Step =
  | ({ phase: "search" } & SearchBounds)
  | { phase: "between"; candidates: [better: number, worse: number] }
  | { phase: "select"; bracketIndex: number }
  | { phase: "done"; bracketIndex: number; score: number };

export interface SearchState {
  scale: ScaleType;
  step: Step;
  scaleShown: boolean;
}

type Answer = "better" | "match" | "worse";

export type SearchAction =
  | { type: "changeScale"; scale: ScaleType }
  | { type: "answer"; answer: Answer }
  | { type: "chooseBracket"; bracketIndex: number }
  | { type: "chooseScore"; score: number }
  | { type: "toggleScale" }
  | { type: "reset" };

export function midpoint({ bestIndex, worstIndex }: SearchBounds): number {
  return Math.floor((bestIndex + worstIndex) / 2);
}

export function initSearch(scale: ScaleType): SearchState {
  return {
    scale,
    step: {
      phase: "search",
      bestIndex: 0,
      worstIndex: scales[scale].length - 1,
    },
    scaleShown: false,
  };
}

function choose(scale: ScaleType, bracketIndex: number): Step {
  const bracket = scales[scale][bracketIndex];
  return isSpeakerBracket(bracket)
    ? { phase: "select", bracketIndex }
    : { phase: "done", bracketIndex, score: bracket.score };
}

function applyAnswer(
  scale: ScaleType,
  step: Extract<Step, { phase: "search" }>,
  answer: Answer,
): Step {
  const mid = midpoint(step);
  switch (answer) {
    case "match":
      return choose(scale, mid);
    case "better":
      if (mid > step.bestIndex) return { ...step, worstIndex: mid - 1 };
      if (mid === 0) return choose(scale, mid);
      return { phase: "between", candidates: [mid - 1, mid] };
    case "worse":
      if (mid < step.worstIndex) return { ...step, bestIndex: mid + 1 };
      if (mid === scales[scale].length - 1) return choose(scale, mid);
      return { phase: "between", candidates: [mid, mid + 1] };
  }
}

export function searchReducer(state: SearchState, action: SearchAction): SearchState {
  const { scale, step } = state;
  switch (action.type) {
    case "changeScale":
      return initSearch(action.scale);
    case "reset":
      return initSearch(scale);
    case "toggleScale":
      return { ...state, scaleShown: !state.scaleShown };
    case "answer":
      if (step.phase !== "search") return state;
      return { ...state, step: applyAnswer(scale, step, action.answer) };
    case "chooseBracket":
      if (step.phase !== "between") return state;
      return { ...state, step: choose(scale, action.bracketIndex) };
    case "chooseScore":
      if (step.phase !== "select") return state;
      return {
        ...state,
        step: {
          phase: "done",
          bracketIndex: step.bracketIndex,
          score: action.score,
        },
      };
  }
}
