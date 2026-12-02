import type { ScaleType } from "../types";

const options: readonly { scale: ScaleType; label: string }[] = [
  { scale: "speaker", label: "Speaker" },
  { scale: "chair", label: "Chair" },
  { scale: "panellist", label: "Panellist and Trainee" },
];

interface ScaleSelectionProps {
  value: ScaleType;
  onChange: (scale: ScaleType) => void;
}

export default function ScaleSelection({ value, onChange }: ScaleSelectionProps) {
  return (
    <div className="scale-selection">
      <label htmlFor="scale-select">Select scale: </label>
      <select
        id="scale-select"
        value={value}
        onChange={(e) => {
          const selected = options.find(({ scale }) => scale === e.target.value);
          if (selected) onChange(selected.scale);
        }}
      >
        {options.map(({ scale, label }) => (
          <option key={scale} value={scale}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
