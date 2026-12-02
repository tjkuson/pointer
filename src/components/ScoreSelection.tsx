import type { ScoreOption } from "../brackets";

interface ScoreSelectionProps {
  options: readonly ScoreOption[];
  onSelect: (score: number) => void;
}

export default function ScoreSelection({ options, onSelect }: ScoreSelectionProps) {
  return (
    <div>
      <p>Position within this bracket:</p>
      <div className="button-container">
        {options.map(({ label, score }) => (
          <button
            type="button"
            key={score}
            onClick={() => {
              onSelect(score);
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
