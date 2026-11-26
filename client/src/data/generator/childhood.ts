/** Things children used to do (lesson 12): infinitive, the rest, English. */
export const childhoodHabits: {verb: string; rest: string; en: string}[] = [
  {verb: "giocare", rest: "a calcio", en: "play football"},
  {
    verb: "andare",
    rest: "al mare ogni estate",
    en: "go to the seaside every summer",
  },
  {verb: "avere", rest: "un cane", en: "have a dog"},
  {verb: "abitare", rest: "in campagna", en: "live in the countryside"},
  {verb: "leggere", rest: "i fumetti", en: "read comics"},
  {verb: "andare", rest: "a scuola in bicicletta", en: "cycle to school"},
  {verb: "fare", rest: "i compiti dopo pranzo", en: "do homework after lunch"},
  {verb: "dormire", rest: "dai nonni", en: "sleep at the grandparents'"},
  {
    verb: "giocare",
    rest: "all'aperto tutto il giorno",
    en: "play outdoors all day",
  },
];

/** What someone was doing when something happened: imperfect, English -ing. */
export const backgrounds: {verb: string; rest: string; en: string}[] = [
  {verb: "leggere", rest: "", en: "reading"},
  {verb: "cucinare", rest: "", en: "cooking"},
  {verb: "dormire", rest: "", en: "sleeping"},
  {verb: "guardare", rest: "la TV", en: "watching TV"},
  {verb: "studiare", rest: "", en: "studying"},
  {verb: "fare", rest: "i compiti", en: "doing homework"},
];

/**
 * What happened, in the passato prossimo. With essere the participle is a
 * stem that agrees with the person: "arrivat" → arrivato, arrivata.
 */
export const interruptions: {
  aux: "avere" | "essere";
  participle: string;
  en: string;
}[] = [
  {aux: "essere", participle: "arrivat", en: "arrived"},
  {aux: "avere", participle: "telefonato", en: "phoned"},
  {aux: "essere", participle: "tornat", en: "came back"},
  {aux: "avere", participle: "chiamato", en: "called"},
];
