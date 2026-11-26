import type {Subject} from "../../types";
import {reflexivePronouns} from "../verbs";

type Person = Subject["person"];

const imperfectEndings = ["vo", "vi", "va", "vamo", "vate", "vano"];

// Imperfect stems that don't come from the infinitive
const imperfectStems: Record<string, string> = {
  fare: "face",
  bere: "beve",
  dire: "dice",
};

const essereImperfect = ["ero", "eri", "era", "eravamo", "eravate", "erano"];

/** Imperfect: giocare → giocavo, fare → facevo, alzarsi → mi alzavo. */
export function imperfect(infinitive: string, person: Person): string {
  if (infinitive.endsWith("rsi")) {
    const verb = `${infinitive.slice(0, -3)}re`;
    return `${reflexivePronouns[person]} ${imperfect(verb, person)}`;
  }
  if (infinitive === "essere") return essereImperfect[person];
  const stem = imperfectStems[infinitive] ?? infinitive.slice(0, -2);
  return stem + imperfectEndings[person];
}

const conditionalEndings = ["ei", "esti", "ebbe", "emmo", "este", "ebbero"];

// Future / conditional stems that drop or change a vowel
const conditionalStems: Record<string, string> = {
  essere: "sar",
  avere: "avr",
  andare: "andr",
  potere: "potr",
  dovere: "dovr",
  sapere: "sapr",
  vedere: "vedr",
  vivere: "vivr",
  volere: "vorr",
  venire: "verr",
  bere: "berr",
  fare: "far",
  dare: "dar",
  stare: "star",
};

function conditionalStem(infinitive: string) {
  const known = conditionalStems[infinitive];
  if (known) return known;
  const stem = infinitive.slice(0, -3);
  if (!infinitive.endsWith("are")) return infinitive.slice(0, -2) + "r"; // prendere → prender
  if (/[cg]i$/.test(stem)) return `${stem.slice(0, -1)}er`; // mangiare → manger
  if (/[cg]$/.test(stem)) return `${stem}her`; // cercare → cercher
  return `${stem}er`; // parlare → parler
}

/** Present conditional: parlare → parlerei, volere → vorrei. */
export const conditional = (infinitive: string, person: Person) =>
  conditionalStem(infinitive) + conditionalEndings[person];
