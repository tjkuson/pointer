interface BracketDescriptionProps {
  description: string;
}

export default function BracketDescription({ description }: BracketDescriptionProps) {
  const points = description
    .split("\n")
    .map((point) => point.trim())
    .filter(Boolean);

  return (
    <ul>
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}
