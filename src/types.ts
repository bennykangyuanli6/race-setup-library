export type Language = "zh" | "en";
export type GameId = "acc" | "iracing" | "lmu";
export type SetupPurpose = "qualifying" | "endurance";
export type Weather = "dry" | "lightRain" | "heavyRain";

export interface ParameterGuideText {
  what: string;
  up: string;
  down: string;
  when: string;
}

export interface SetupParameter {
  name: string;
  value: string;
  unit?: string;
  guideKey: string;
}

export interface SetupGroup {
  name: string;
  rows: SetupParameter[];
}

export interface RacingSetup {
  id: string;
  game: Exclude<GameId, "lmu">;
  carId: `${Exclude<GameId, "lmu">}:${string}`;
  car: string;
  track: string;
  weather: Weather;
  purpose: SetupPurpose;
  confidence: "verified" | "source-oriented" | "needs-review";
  version: string;
  capturedAt: string;
  sourceType: string;
  sourceUrl: string;
  groups: SetupGroup[];
}
