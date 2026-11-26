import type {
  GrammarCategory,
  GrammarGrouping,
  GroupingOption,
} from "../../types";
import {grammarLessons1to4} from "./lessons1to4";
import {grammarLessons5to8} from "./lessons5to8";
import {grammarLessons11to13} from "./lessons11to13";
import {grammarLessons9to10} from "./lessons9to10";

// Grammar from Nuovo Espresso 1 and 2, lessons 1–13, kept to short summaries.
export const grammarPoints = [
  ...grammarLessons1to4,
  ...grammarLessons5to8,
  ...grammarLessons9to10,
  ...grammarLessons11to13,
];

export const grammarCategories: GrammarCategory[] = [
  {id: "articles", title: "Articles", italian: "Gli articoli"},
  {id: "nouns", title: "Nouns & adjectives", italian: "Nomi e aggettivi"},
  {id: "verbs", title: "Verbs", italian: "I verbi"},
  {id: "prepositions", title: "Prepositions", italian: "Le preposizioni"},
  {id: "pronouns", title: "Pronouns", italian: "I pronomi"},
  {id: "phrases", title: "Useful structures", italian: "Espressioni"},
];

export const grammarGroupings: GroupingOption<GrammarGrouping>[] = [
  {value: "lesson", label: "By lesson"},
  {value: "category", label: "By area"},
];
