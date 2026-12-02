import { scoresIn } from "../brackets";
import type { Bracket } from "../types";

interface ScoreRangeProps {
	bracket: Bracket;
	selected: number;
}

export default function ScoreRange({ bracket, selected }: ScoreRangeProps) {
	return (
		<div className="score-range">
			{scoresIn(bracket).map((score) => (
				<span
					key={score}
					className={
						score === selected ? "selected-score" : "neighbouring-score"
					}
				>
					{score}
				</span>
			))}
		</div>
	);
}
