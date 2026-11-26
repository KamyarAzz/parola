import type {
  GroupingOption,
  ScenarioFormatInfo,
  SentenceGrouping,
} from "../../types";
import {scenariosLessons11to13} from "./lessons11to13";
import {scenariosLessons1to4} from "./lessons1to4";
import {scenariosLessons5to8} from "./lessons5to8";
import {scenariosLessons9to10} from "./lessons9to10";

// Sentence practice for Nuovo Espresso 1 and 2, lessons 1–13.
export const scenarios = [
  ...scenariosLessons1to4,
  ...scenariosLessons5to8,
  ...scenariosLessons9to10,
  ...scenariosLessons11to13,
];

export const scenarioFormats: ScenarioFormatInfo[] = [
  {id: "dialogue", title: "Dialogues", italian: "Dialoghi"},
  {id: "text", title: "Short texts", italian: "Testi"},
  {id: "drill", title: "Sentence drills", italian: "Frasi"},
];

export const sentenceGroupings: GroupingOption<SentenceGrouping>[] = [
  {value: "lesson", label: "By lesson"},
  {value: "format", label: "By type"},
];
