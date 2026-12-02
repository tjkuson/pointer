import { bracketLabel } from "../brackets";
import type { Bracket } from "../types";
import BracketDescription from "./BracketDescription";

interface FullScaleProps {
  brackets: readonly Bracket[];
  shown: boolean;
  onToggle: () => void;
}

export default function FullScale({ brackets, shown, onToggle }: FullScaleProps) {
  return (
    <div>
      <div className="button-container">
        <button type="button" aria-expanded={shown} onClick={onToggle}>
          {shown ? "Hide Scale" : "Just show me the scale"}
        </button>
      </div>
      {shown && (
        <div className="scale-container">
          {[...brackets].reverse().map((bracket) => (
            <div key={bracketLabel(bracket)}>
              <h3>{bracketLabel(bracket)}</h3>
              <BracketDescription description={bracket.description} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
