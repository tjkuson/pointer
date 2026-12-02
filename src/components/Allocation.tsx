import type { Dispatch } from "react";
import { isSpeakerBracket, scoreOptions } from "../brackets";
import { scales } from "../data/scales";
import { type SearchAction, type Step, midpoint } from "../search";
import type { ScaleType } from "../types";
import BracketDescription from "./BracketDescription";
import ScoreRange from "./ScoreRange";
import ScoreSelection from "./ScoreSelection";

interface AllocationProps {
  scale: ScaleType;
  step: Step;
  dispatch: Dispatch<SearchAction>;
}

export default function Allocation({ scale, step, dispatch }: AllocationProps) {
  const brackets = scales[scale];

  switch (step.phase) {
    case "search": {
      const bracket = brackets[midpoint(step)];
      return (
        <div>
          <BracketDescription description={bracket.description} />
          <p>
            Does the {scale === "speaker" ? "speech" : "adjudication"} match this description, is it
            worse, or is it better?
          </p>
          <div className="button-container">
            <button
              type="button"
              onClick={() => {
                dispatch({ type: "answer", answer: "worse" });
              }}
            >
              Worse
            </button>
            <button
              type="button"
              onClick={() => {
                dispatch({ type: "answer", answer: "match" });
              }}
            >
              MATCH
            </button>
            <button
              type="button"
              onClick={() => {
                dispatch({ type: "answer", answer: "better" });
              }}
            >
              Better
            </button>
          </div>
          <p>
            Focus on the current description only. If no exact match is available, you’ll choose
            between the closest available brackets.
          </p>
        </div>
      );
    }

    case "between":
      return (
        <div>
          <p>Your selection is between two brackets:</p>
          {step.candidates.map((bracketIndex, i) => (
            <div key={bracketIndex}>
              <h2>Bracket {i + 1}:</h2>
              <BracketDescription description={brackets[bracketIndex].description} />
            </div>
          ))}
          <p>Which bracket matches better?</p>
          <div className="button-container">
            {step.candidates.map((bracketIndex, i) => (
              <button
                type="button"
                key={bracketIndex}
                onClick={() => {
                  dispatch({ type: "chooseBracket", bracketIndex });
                }}
              >
                Bracket {i + 1}
              </button>
            ))}
          </div>
        </div>
      );

    case "select": {
      const bracket = brackets[step.bracketIndex];
      return (
        <div>
          <h2>Selected Bracket:</h2>
          <BracketDescription description={bracket.description} />
          {isSpeakerBracket(bracket) && (
            <ScoreSelection
              options={scoreOptions(bracket, {
                isTop: step.bracketIndex === 0,
                isBottom: step.bracketIndex === brackets.length - 1,
              })}
              onSelect={(score) => {
                dispatch({ type: "chooseScore", score });
              }}
            />
          )}
        </div>
      );
    }

    case "done": {
      const bracket = brackets[step.bracketIndex];
      return (
        <div>
          <p>You have selected a score of...</p>
          <ScoreRange bracket={bracket} selected={step.score} />
          <BracketDescription description={bracket.description} />
          <div className="button-container">
            <button
              type="button"
              onClick={() => {
                dispatch({ type: "reset" });
              }}
            >
              Start Over
            </button>
          </div>
        </div>
      );
    }
  }
}
