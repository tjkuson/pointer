import type { Bracket, ScaleType } from "../types";
import { chairScale } from "./chairScale";
import { panellistScale } from "./panellistScale";
import { speakerScale } from "./speakerScale";

export const scales = {
  speaker: speakerScale,
  chair: chairScale,
  panellist: panellistScale,
} satisfies Record<ScaleType, readonly Bracket[]>;
