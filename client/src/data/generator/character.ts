import type {Adjective} from "../../types";

/** Looks and personality (lesson 13), singular forms are what's used. */
export const traits: Adjective[] = [
  {en: "tall", forms: ["alto", "alta", "alti", "alte"]},
  {en: "short", forms: ["basso", "bassa", "bassi", "basse"]},
  {en: "thin", forms: ["magro", "magra", "magri", "magre"]},
  {en: "nice", forms: ["simpatico", "simpatica", "simpatici", "simpatiche"]},
  {en: "kind", forms: ["gentile", "gentile", "gentili", "gentili"]},
  {en: "stubborn", forms: ["testardo", "testarda", "testardi", "testarde"]},
  {en: "lazy", forms: ["pigro", "pigra", "pigri", "pigre"]},
  {en: "generous", forms: ["generoso", "generosa", "generosi", "generose"]},
  {
    en: "funny",
    forms: ["divertente", "divertente", "divertenti", "divertenti"],
  },
  {en: "shy", forms: ["timido", "timida", "timidi", "timide"]},
  {
    en: "intelligent",
    forms: ["intelligente", "intelligente", "intelligenti", "intelligenti"],
  },
];

/** "has … hair / eyes", already in the masculine plural. */
export const features: {it: string; en: string}[] = [
  {it: "i capelli biondi", en: "blond hair"},
  {it: "i capelli ricci", en: "curly hair"},
  {it: "i capelli lunghi", en: "long hair"},
  {it: "i capelli corti", en: "short hair"},
  {it: "i capelli [scuri|neri]", en: "dark hair"},
  {it: "gli occhi verdi", en: "green eyes"},
  {it: "gli occhi [azzurri|blu]", en: "blue eyes"},
  {it: "la barba", en: "a beard"},
];

/** Advice and wishes with the conditional: dovrei, vorrei… */
export const conditionalModals: {verb: string; en: string}[] = [
  {verb: "dovere", en: "should"},
  {verb: "volere", en: "would like to"},
];

export const plans: {it: string; en: string}[] = [
  {it: "studiare di più", en: "study more"},
  {it: "dormire di più", en: "sleep more"},
  {it: "fare più sport", en: "do more sport"},
  {it: "andare a letto presto", en: "go to bed early"},
  {it: "imparare a nuotare", en: "learn to swim"},
  {it: "andare in vacanza", en: "go on holiday"},
];
