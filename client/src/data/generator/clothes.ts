import type {Adjective, Noun} from "../../types";

/** Clothes, with plural-only ones (pantaloni) marked (lesson 11). */
export const clothes: {noun: Noun; plural: boolean}[] = [
  {
    noun: {it: "giacca", pl: "giacche", g: "f", en: "jacket", enPl: "jackets"},
    plural: false,
  },
  {
    noun: {it: "gonna", pl: "gonne", g: "f", en: "skirt", enPl: "skirts"},
    plural: false,
  },
  {
    noun: {it: "camicia", pl: "camicie", g: "f", en: "shirt", enPl: "shirts"},
    plural: false,
  },
  {
    noun: {it: "sciarpa", pl: "sciarpe", g: "f", en: "scarf", enPl: "scarves"},
    plural: false,
  },
  {
    noun: {
      it: "maglione",
      pl: "maglioni",
      g: "m",
      en: "jumper",
      enPl: "jumpers",
    },
    plural: false,
  },
  {
    noun: {it: "cappotto", pl: "cappotti", g: "m", en: "coat", enPl: "coats"},
    plural: false,
  },
  {
    noun: {it: "cappello", pl: "cappelli", g: "m", en: "hat", enPl: "hats"},
    plural: false,
  },
  {
    noun: {it: "vestito", pl: "vestiti", g: "m", en: "dress", enPl: "dresses"},
    plural: false,
  },
  {
    noun: {
      it: "pantaloni",
      pl: "pantaloni",
      g: "m",
      en: "trousers",
      enPl: "trousers",
    },
    plural: true,
  },
  {
    noun: {it: "scarpe", pl: "scarpe", g: "f", en: "shoes", enPl: "shoes"},
    plural: true,
  },
  {
    noun: {it: "stivali", pl: "stivali", g: "m", en: "boots", enPl: "boots"},
    plural: true,
  },
  {
    noun: {it: "guanti", pl: "guanti", g: "m", en: "gloves", enPl: "gloves"},
    plural: true,
  },
];

const invariable = (word: string, en: string): Adjective => ({
  en,
  forms: [word, word, word, word],
});

export const colours: Adjective[] = [
  {en: "red", forms: ["rosso", "rossa", "rossi", "rosse"]},
  {en: "black", forms: ["nero", "nera", "neri", "nere"]},
  {en: "white", forms: ["bianco", "bianca", "bianchi", "bianche"]},
  {en: "grey", forms: ["grigio", "grigia", "grigi", "grigie"]},
  {en: "yellow", forms: ["giallo", "gialla", "gialli", "gialle"]},
  {en: "green", forms: ["verde", "verde", "verdi", "verdi"]},
  {en: "brown", forms: ["marrone", "marrone", "marroni", "marroni"]},
  invariable("blu", "blue"),
  invariable("rosa", "pink"),
];

/** For "too …" */
export const fits: Adjective[] = [
  {en: "long", forms: ["lungo", "lunga", "lunghi", "lunghe"]},
  {en: "short", forms: ["corto", "corta", "corti", "corte"]},
  {en: "tight", forms: ["stretto", "stretta", "stretti", "strette"]},
  {en: "loose", forms: ["largo", "larga", "larghi", "larghe"]},
  {en: "expensive", forms: ["caro", "cara", "cari", "care"]},
];

/** For "more / less …" */
export const qualities: Adjective[] = [
  {en: "elegant", forms: ["elegante", "elegante", "eleganti", "eleganti"]},
  {en: "expensive", forms: ["caro", "cara", "cari", "care"]},
  {en: "comfortable", forms: ["comodo", "comoda", "comodi", "comode"]},
  {en: "practical", forms: ["pratico", "pratica", "pratici", "pratiche"]},
];

/** Things to tell a friend to do with clothes: infinitive, tu imperative. */
export const clothesActions: {it: string; imperative: string; en: string}[] = [
  {it: "provare", imperative: "prova", en: "try on"},
  {it: "comprare", imperative: "compra", en: "buy"},
  {it: "prendere", imperative: "prendi", en: "take"},
  {it: "mettere", imperative: "metti", en: "put on"},
];
