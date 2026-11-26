import type {GroupingOption, Verb, VerbGrouping, VerbTypeInfo} from "../types";

export const pronouns = ["io", "tu", "lui / lei", "noi", "voi", "loro"];

export const verbTypes: VerbTypeInfo[] = [
  {
    id: "are",
    title: "Regular -are verbs",
    italian: "Verbi in -are",
    tag: "-are",
  },
  {
    id: "ere",
    title: "Regular -ere verbs",
    italian: "Verbi in -ere",
    tag: "-ere",
  },
  {
    id: "ire",
    title: "Regular -ire verbs",
    italian: "Verbi in -ire",
    tag: "-ire",
  },
  {
    id: "isc",
    title: "-ire verbs with -isc-",
    italian: "Verbi in -isc-",
    tag: "-isc-",
  },
  {
    id: "reflexive",
    title: "Reflexive verbs",
    italian: "Verbi riflessivi",
    tag: "riflessivo",
  },
  {
    id: "irregular",
    title: "Irregular verbs",
    italian: "Verbi irregolari",
    tag: "irregolare",
  },
];

export const verbGroupings: GroupingOption<VerbGrouping>[] = [
  {value: "lesson", label: "By lesson"},
  {value: "type", label: "By type"},
];

// Verbs from Nuovo Espresso 1 and 2, lessons 1–13. Regular and reflexive verbs are
// conjugated in lib/verbs.ts; irregular ones list their present tense forms.
export const verbs: Verb[] = [
  // Lezione 1
  {
    it: "essere",
    en: "to be",
    lesson: 1,
    type: "irregular",
    forms: ["sono", "sei", "è", "siamo", "siete", "sono"],
  },
  {it: "chiamarsi", en: "to be called", lesson: 1, type: "reflexive"},
  {it: "parlare", en: "to speak", lesson: 1, type: "are"},

  // Lezione 2
  {
    it: "avere",
    en: "to have",
    lesson: 2,
    type: "irregular",
    forms: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
  },
  {
    it: "stare",
    en: "to be / to stay",
    lesson: 2,
    type: "irregular",
    forms: ["sto", "stai", "sta", "stiamo", "state", "stanno"],
  },
  {
    it: "fare",
    en: "to do / to make",
    lesson: 2,
    type: "irregular",
    forms: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"],
  },
  {it: "lavorare", en: "to work", lesson: 2, type: "are"},
  {it: "abitare", en: "to live", lesson: 2, type: "are"},
  {it: "studiare", en: "to study", lesson: 2, type: "are"},

  // Lezione 3
  {it: "prendere", en: "to take / to have", lesson: 3, type: "ere"},
  {it: "mangiare", en: "to eat", lesson: 3, type: "are"},
  {
    it: "bere",
    en: "to drink",
    lesson: 3,
    type: "irregular",
    forms: ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"],
  },
  {it: "pagare", en: "to pay", lesson: 3, type: "are"},

  // Lezione 4
  {it: "leggere", en: "to read", lesson: 4, type: "ere"},
  {it: "dormire", en: "to sleep", lesson: 4, type: "ire"},
  {it: "giocare", en: "to play", lesson: 4, type: "are"},
  {it: "guardare", en: "to watch", lesson: 4, type: "are"},
  {it: "ascoltare", en: "to listen", lesson: 4, type: "are"},
  {it: "finire", en: "to finish", lesson: 4, type: "isc"},
  {it: "preferire", en: "to prefer", lesson: 4, type: "isc"},
  {
    it: "andare",
    en: "to go",
    lesson: 4,
    type: "irregular",
    forms: ["vado", "vai", "va", "andiamo", "andate", "vanno"],
  },
  {
    it: "uscire",
    en: "to go out",
    lesson: 4,
    type: "irregular",
    forms: ["esco", "esci", "esce", "usciamo", "uscite", "escono"],
  },

  // Lezione 5
  {
    it: "potere",
    en: "can / to be able to",
    lesson: 5,
    type: "irregular",
    forms: ["posso", "puoi", "può", "possiamo", "potete", "possono"],
  },
  {
    it: "dovere",
    en: "must / to have to",
    lesson: 5,
    type: "irregular",
    forms: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"],
  },
  {
    it: "volere",
    en: "to want",
    lesson: 5,
    type: "irregular",
    forms: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"],
  },
  {it: "prenotare", en: "to book", lesson: 5, type: "are"},
  {it: "partire", en: "to leave", lesson: 5, type: "ire"},
  {it: "capire", en: "to understand", lesson: 5, type: "isc"},

  // Lezione 6
  {
    it: "venire",
    en: "to come",
    lesson: 6,
    type: "irregular",
    forms: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"],
  },
  {
    it: "sapere",
    en: "to know",
    lesson: 6,
    type: "irregular",
    forms: ["so", "sai", "sa", "sappiamo", "sapete", "sanno"],
  },
  {it: "cercare", en: "to look for", lesson: 6, type: "are"},
  {it: "girare", en: "to turn", lesson: 6, type: "are"},
  {it: "attraversare", en: "to cross", lesson: 6, type: "are"},

  // Lezione 7
  {it: "arrivare", en: "to arrive", lesson: 7, type: "are"},
  {it: "tornare", en: "to come back", lesson: 7, type: "are"},
  {it: "visitare", en: "to visit", lesson: 7, type: "are"},
  {it: "vedere", en: "to see", lesson: 7, type: "ere"},
  {it: "scrivere", en: "to write", lesson: 7, type: "ere"},

  // Lezione 8
  {it: "comprare", en: "to buy", lesson: 8, type: "are"},
  {it: "mettere", en: "to put", lesson: 8, type: "ere"},
  {it: "spendere", en: "to spend", lesson: 8, type: "ere"},
  {it: "offrire", en: "to offer", lesson: 8, type: "ire"},
  {
    it: "dare",
    en: "to give",
    lesson: 8,
    type: "irregular",
    forms: ["do", "dai", "dà", "diamo", "date", "danno"],
  },

  // Lezione 9
  {it: "svegliarsi", en: "to wake up", lesson: 9, type: "reflexive"},
  {it: "alzarsi", en: "to get up", lesson: 9, type: "reflexive"},
  {it: "lavarsi", en: "to wash (yourself)", lesson: 9, type: "reflexive"},
  {it: "vestirsi", en: "to get dressed", lesson: 9, type: "reflexive"},
  {it: "riposarsi", en: "to rest", lesson: 9, type: "reflexive"},
  {it: "divertirsi", en: "to have fun", lesson: 9, type: "reflexive"},
  {it: "annoiarsi", en: "to get bored", lesson: 9, type: "reflexive"},
  {it: "mettersi", en: "to put on (clothes)", lesson: 9, type: "reflexive"},
  {
    it: "farsi",
    en: "to have (a shower), to make yourself",
    lesson: 9,
    type: "reflexive",
    forms: [
      "mi faccio",
      "ti fai",
      "si fa",
      "ci facciamo",
      "vi fate",
      "si fanno",
    ],
  },
  {it: "pranzare", en: "to have lunch", lesson: 9, type: "are"},
  {it: "cenare", en: "to have dinner", lesson: 9, type: "are"},
  {it: "correre", en: "to run", lesson: 9, type: "ere"},

  // Lezione 10
  {it: "sposarsi", en: "to get married", lesson: 10, type: "reflexive"},
  {it: "sentirsi", en: "to feel", lesson: 10, type: "reflexive"},
  {
    it: "trasferirsi",
    en: "to move (house)",
    lesson: 10,
    type: "reflexive",
    forms: [
      "mi trasferisco",
      "ti trasferisci",
      "si trasferisce",
      "ci trasferiamo",
      "vi trasferite",
      "si trasferiscono",
    ],
  },
  {
    it: "conoscere",
    en: "to know (a person) / to meet",
    lesson: 10,
    type: "ere",
  },
  {it: "nascere", en: "to be born", lesson: 10, type: "ere"},
  {it: "vivere", en: "to live", lesson: 10, type: "ere"},
  {it: "telefonare", en: "to phone", lesson: 10, type: "are"},
  {it: "regalare", en: "to give (as a present)", lesson: 10, type: "are"},

  // Lezione 11
  {
    it: "piacere",
    en: "to please, to be liked",
    lesson: 11,
    type: "irregular",
    forms: ["piaccio", "piaci", "piace", "piacciamo", "piacete", "piacciono"],
  },
  {it: "provare", en: "to try (on)", lesson: 11, type: "are"},
  {it: "portare", en: "to wear / to bring", lesson: 11, type: "are"},
  {it: "indossare", en: "to wear", lesson: 11, type: "are"},
  {it: "cambiare", en: "to change / to exchange", lesson: 11, type: "are"},
  {it: "costare", en: "to cost", lesson: 11, type: "are"},
  {it: "consigliare", en: "to advise", lesson: 11, type: "are"},
  {it: "sembrare", en: "to seem", lesson: 11, type: "are"},
  {it: "aprire", en: "to open", lesson: 11, type: "ire"},
  {it: "chiudere", en: "to close", lesson: 11, type: "ere"},

  // Lezione 12
  {it: "ricordarsi", en: "to remember", lesson: 12, type: "reflexive"},
  {it: "raccontare", en: "to tell (a story)", lesson: 12, type: "are"},
  {it: "passare", en: "to spend (time) / to pass", lesson: 12, type: "are"},
  {it: "crescere", en: "to grow up", lesson: 12, type: "ere"},
  {it: "nuotare", en: "to swim", lesson: 12, type: "are"},
  {it: "disegnare", en: "to draw", lesson: 12, type: "are"},
  {it: "pensare", en: "to think", lesson: 12, type: "are"},
  {
    it: "dire",
    en: "to say / to tell",
    lesson: 12,
    type: "irregular",
    forms: ["dico", "dici", "dice", "diciamo", "dite", "dicono"],
  },

  // Lezione 13
  {
    it: "farcela",
    en: "to manage (it)",
    lesson: 13,
    type: "irregular",
    forms: [
      "ce la faccio",
      "ce la fai",
      "ce la fa",
      "ce la facciamo",
      "ce la fate",
      "ce la fanno",
    ],
  },
  {
    it: "andarsene",
    en: "to leave, to go away",
    lesson: 13,
    type: "irregular",
    forms: [
      "me ne vado",
      "te ne vai",
      "se ne va",
      "ce ne andiamo",
      "ve ne andate",
      "se ne vanno",
    ],
  },
  {it: "cominciare", en: "to begin", lesson: 13, type: "are"},
  {it: "assomigliare", en: "to look like", lesson: 13, type: "are"},
  {it: "descrivere", en: "to describe", lesson: 13, type: "ere"},
  {it: "innamorarsi", en: "to fall in love", lesson: 13, type: "reflexive"},
  {it: "arrabbiarsi", en: "to get angry", lesson: 13, type: "reflexive"},
];
