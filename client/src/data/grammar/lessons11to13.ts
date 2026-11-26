import type {GrammarPoint} from "../../types";
import {gap} from "./exercise";

// Nuovo Espresso 2, lessons 1–3 (11–13 here).
export const grammarLessons11to13: GrammarPoint[] = [
  // Lezione 11
  {
    id: "colours",
    lesson: 11,
    category: "nouns",
    title: "Colours",
    italian: "I colori",
    summary:
      "Most colours agree like other adjectives: rosso, rossa, rossi, rosse; verde, verdi. A few never change: rosa, viola, blu, beige. Colours go after the noun.",
    table: [
      ["", "m", "f", "m pl", "f pl"],
      ["-o", "nero", "nera", "neri", "nere"],
      ["-e", "verde", "verde", "verdi", "verdi"],
      ["invariable", "blu", "blu", "blu", "blu"],
    ],
    examples: [
      {it: "Cerco una giacca nera.", en: "I'm looking for a black jacket."},
      {it: "Ho due maglioni verdi.", en: "I have two green jumpers."},
      {it: "Mi piacciono le scarpe rosa.", en: "I like the pink shoes."},
    ],
    exercises: [
      gap("Vorrei una gonna ___. (rosso)", [
        "rossa",
        "rosso",
        "rosse",
        "rossi",
      ]),
      gap("Porta sempre pantaloni ___. (grigio)", [
        "grigi",
        "grigio",
        "grigia",
        "grige",
      ]),
      gap("Ho comprato due camicie ___. (blu)", ["blu", "blue", "bli", "blui"]),
      gap("Gli occhi di Marco sono ___. (verde)", [
        "verdi",
        "verde",
        "verdo",
        "verda",
      ]),
      gap("Le borse ___ sono in saldo. (viola)", [
        "viola",
        "viole",
        "violi",
        "violo",
      ]),
    ],
  },
  {
    id: "indirect-pronouns",
    lesson: 11,
    category: "pronouns",
    title: "Indirect pronouns: to me, to him",
    italian: "I pronomi indiretti",
    summary:
      "With piacere, stare (bene), sembrare, consigliare the person is indirect: mi, ti, gli (him), le (her), Le (you, formal), ci, vi, gli (them) before the verb. The stressed forms a me, a te, a lui… are for emphasis and contrast: a me piace, e a te?",
    table: [
      ["", "unstressed", "stressed"],
      ["io", "mi", "a me"],
      ["tu", "ti", "a te"],
      ["lui / lei / Lei", "gli / le / Le", "a lui / a lei / a Lei"],
      ["noi", "ci", "a noi"],
      ["voi", "vi", "a voi"],
      ["loro", "gli", "a loro"],
    ],
    examples: [
      {it: "Le piace questa gonna?", en: "Do you like this skirt? (formal)"},
      {
        it: "A Marco gli stivali non piacciono.",
        en: "Marco doesn't like boots.",
      },
      {
        it: "A me piace il rosso, a lui no.",
        en: "I like red, he doesn't.",
      },
      {it: "Questa giacca ti sta bene.", en: "This jacket suits you."},
    ],
    exercises: [
      gap("Signora, ___ piace questo cappotto?", ["Le", "La", "Gli", "Ti"]),
      gap("Marco ama lo sport: ___ piace correre.", ["gli", "le", "lo", "ci"]),
      gap("Anna non mette mai la gonna: non ___ piace.", [
        "le",
        "gli",
        "la",
        "mi",
      ]),
      gap("A me piace il blu, e a ___?", ["te", "ti", "tu", "tuo"]),
      gap("Queste scarpe non ___ piacciono, sono troppo strette.", [
        "mi",
        "me",
        "io",
        "a me",
      ]),
      gap("Ragazzi, ___ piace la pizza?", ["vi", "ci", "gli", "ti"]),
    ],
  },
  {
    id: "troppo",
    lesson: 11,
    category: "phrases",
    title: "Too: troppo",
    italian: "Troppo",
    summary:
      "Before an adjective troppo means too and never changes: troppo stretti. Before a noun it means too much / too many and agrees: troppa gente, troppi vestiti.",
    examples: [
      {
        it: "Questi pantaloni sono troppo lunghi.",
        en: "These trousers are too long.",
      },
      {it: "Ho troppe scarpe!", en: "I have too many shoes!"},
      {it: "È troppo caro per me.", en: "It's too expensive for me."},
    ],
    exercises: [
      gap("La gonna è ___ corta.", ["troppo", "troppa", "troppe", "troppi"]),
      gap("Hai comprato ___ magliette!", [
        "troppe",
        "troppo",
        "troppi",
        "troppa",
      ]),
      gap("In centro c'è ___ gente.", ["troppa", "troppo", "troppe", "troppi"]),
      gap("Questi stivali sono ___ cari.", [
        "troppo",
        "troppi",
        "troppe",
        "troppa",
      ]),
    ],
  },
  {
    id: "questo-quello",
    lesson: 11,
    category: "nouns",
    title: "This and that: questo, quello",
    italian: "Questo / quello",
    summary:
      "questo (this) agrees like -o adjectives. quello (that) before a noun changes like the article: il → quel, lo → quello, l' → quell', i → quei, gli → quegli, la → quella, le → quelle. On its own it stays quello, quella, quelli, quelle.",
    table: [
      ["article", "quello"],
      ["il cappotto", "quel cappotto"],
      ["lo stivale", "quello stivale"],
      ["l'impermeabile", "quell'impermeabile"],
      ["i guanti", "quei guanti"],
      ["gli occhiali", "quegli occhiali"],
      ["la giacca", "quella giacca"],
      ["le scarpe", "quelle scarpe"],
    ],
    examples: [
      {it: "Quanto costa quel maglione?", en: "How much is that jumper?"},
      {
        it: "Preferisco questa, non quella.",
        en: "I prefer this one, not that one.",
      },
      {it: "Mi piacciono quegli stivali.", en: "I like those boots."},
    ],
    exercises: [
      gap("Posso provare ___ giacca in vetrina?", [
        "quella",
        "quel",
        "quello",
        "quelle",
      ]),
      gap("Quanto costa ___ cappello?", ["quel", "quello", "quella", "quei"]),
      gap("Mi piacciono ___ occhiali da sole.", [
        "quegli",
        "quei",
        "quelli",
        "quelle",
      ]),
      gap("___ pantaloni sono troppo stretti.", [
        "Quei",
        "Quegli",
        "Quel",
        "Quelli",
      ]),
      gap("Ti piace ___ impermeabile?", ["quell'", "quel", "quello", "quella"]),
      gap("Questo maglione o ___?", ["quello", "quel", "quell'", "quei"]),
    ],
  },
  {
    id: "imperative-tu",
    lesson: 11,
    category: "verbs",
    title: "Telling a friend: the imperative",
    italian: "L'imperativo (tu)",
    summary:
      "To tell a friend what to do: -are verbs end in -a (prova!), -ere and -ire verbs in -i (prendi!, apri!, finisci!). Not: non + infinitive (non comprare!). Pronouns join the end: provalo!",
    table: [
      ["", "do it", "don't"],
      ["provare", "prova!", "non provare!"],
      ["prendere", "prendi!", "non prendere!"],
      ["aprire", "apri!", "non aprire!"],
      ["finire", "finisci!", "non finire!"],
    ],
    examples: [
      {it: "Prova questa giacca!", en: "Try this jacket on!"},
      {
        it: "Non comprare quelle scarpe, sono troppo care.",
        en: "Don't buy those shoes, they're too expensive.",
      },
      {it: "Prendi la taglia 42!", en: "Take a size 42!"},
    ],
    exercises: [
      gap("Marco, ___ questa camicia! (provare)", [
        "prova",
        "provi",
        "provare",
        "provate",
      ]),
      gap("Luca, ___ la porta, per favore! (aprire)", [
        "apri",
        "apra",
        "aprire",
        "apre",
      ]),
      gap("Non ___ quel cappotto, è brutto! (comprare)", [
        "comprare",
        "compra",
        "compri",
        "comprate",
      ]),
      gap("Sara, ___ questo libro, è bellissimo! (leggere)", [
        "leggi",
        "legga",
        "leggere",
        "legge",
      ]),
      gap("Anna, ___ dritto e poi a destra! (girare)", [
        "gira",
        "giri",
        "girare",
        "girate",
      ]),
    ],
  },
  {
    id: "comparatives",
    lesson: 11,
    category: "nouns",
    title: "More and less: più, meno",
    italian: "Il comparativo",
    summary:
      "più / meno + adjective. Comparing two people or things (nouns, names, pronouns): di. Comparing two adjectives, verbs or words with a preposition: che.",
    examples: [
      {
        it: "La giacca è più cara del cappotto.",
        en: "The jacket is more expensive than the coat.",
      },
      {it: "Anna è meno alta di Marco.", en: "Anna is less tall than Marco."},
      {
        it: "Questa gonna è più elegante che comoda.",
        en: "This skirt is more smart than comfortable.",
      },
      {
        it: "Preferisco comprare in centro che online.",
        en: "I prefer buying in town to online.",
      },
    ],
    exercises: [
      gap("Il cotone è più fresco ___ lana.", ["della", "che", "di", "come"]),
      gap("Luca è più giovane ___ me.", ["di", "che", "del", "come"]),
      gap("Queste scarpe sono più belle ___ comode.", [
        "che",
        "di",
        "delle",
        "come",
      ]),
      gap("È più facile parlare ___ scrivere.", ["che", "di", "del", "a"]),
      gap("Roma è ___ grande di Firenze.", ["più", "molto", "tanto", "troppo"]),
    ],
  },

  // Lezione 12
  {
    id: "imperfect",
    lesson: 12,
    category: "verbs",
    title: "Used to: the imperfect",
    italian: "L'imperfetto",
    summary:
      "Drop -re and add -vo, -vi, -va, -vamo, -vate, -vano: giocare → giocavo. Irregular: essere (ero…), fare (facevo), bere (bevevo), dire (dicevo). Use it for habits in the past and for describing people, places and feelings.",
    table: [
      ["", "giocare", "avere", "dormire", "essere", "fare"],
      ["io", "giocavo", "avevo", "dormivo", "ero", "facevo"],
      ["tu", "giocavi", "avevi", "dormivi", "eri", "facevi"],
      ["lui / lei", "giocava", "aveva", "dormiva", "era", "faceva"],
      ["noi", "giocavamo", "avevamo", "dormivamo", "eravamo", "facevamo"],
      ["voi", "giocavate", "avevate", "dormivate", "eravate", "facevate"],
      ["loro", "giocavano", "avevano", "dormivano", "erano", "facevano"],
    ],
    examples: [
      {
        it: "Da piccola abitavo in campagna.",
        en: "As a child I lived in the countryside.",
      },
      {
        it: "Avevamo un cane che si chiamava Furia.",
        en: "We had a dog called Furia.",
      },
      {
        it: "Ogni estate andavamo al mare.",
        en: "Every summer we used to go to the seaside.",
      },
      {it: "Ero un bambino molto timido.", en: "I was a very shy child."},
    ],
    exercises: [
      gap("Da bambino ___ sempre a calcio. (giocare, io)", [
        "giocavo",
        "giocava",
        "giocavi",
        "ho giocato",
      ]),
      gap("Mia nonna ___ una casa in campagna. (avere)", [
        "aveva",
        "avevo",
        "avevano",
        "avevi",
      ]),
      gap("Da piccoli ___ molto vivaci. (essere, noi)", [
        "eravamo",
        "eravate",
        "erano",
        "siamo stati",
      ]),
      gap("Che cosa ___ la domenica da bambino? (fare, tu)", [
        "facevi",
        "fai",
        "facevo",
        "farevi",
      ]),
      gap("I miei genitori ___ tutti e due. (lavorare)", [
        "lavoravano",
        "lavoravamo",
        "lavorava",
        "lavoravate",
      ]),
      gap("Da ragazzo mio padre ___ solo latte. (bere)", [
        "beveva",
        "bereva",
        "beva",
        "bevevo",
      ]),
    ],
  },
  {
    id: "imperfect-or-past",
    lesson: 12,
    category: "verbs",
    title: "Imperfect or passato prossimo?",
    italian: "Imperfetto o passato prossimo",
    summary:
      "Imperfect: what used to happen, how things were, what was going on. Passato prossimo: one finished event. Markers help: di solito, sempre, ogni giorno, mentre → imperfect; una volta, un giorno, all'improvviso, ieri → passato prossimo.",
    examples: [
      {
        it: "Di solito andavamo in montagna, ma una volta siamo andati al mare.",
        en: "We usually went to the mountains, but once we went to the seaside.",
      },
      {
        it: "Mentre leggevo, è arrivato Marco.",
        en: "While I was reading, Marco arrived.",
      },
      {
        it: "Ieri faceva freddo e sono rimasta a casa.",
        en: "Yesterday it was cold and I stayed at home.",
      },
    ],
    exercises: [
      gap("Da bambina ___ sempre con le bambole. (giocare)", [
        "giocavo",
        "ho giocato",
        "gioco",
        "giocato",
      ]),
      gap("Una volta ___ un serpente in giardino! (vedere, io)", [
        "ho visto",
        "vedevo",
        "vedo",
        "visto",
      ]),
      gap("Mentre ___ la TV, è suonato il telefono. (guardare, io)", [
        "guardavo",
        "ho guardato",
        "guardo",
        "guardato",
      ]),
      gap("Ogni estate ___ dai nonni. (andare, noi)", [
        "andavamo",
        "siamo andati",
        "andiamo",
        "andati",
      ]),
      gap("All'improvviso ___ a piovere. (cominciare)", [
        "è cominciato",
        "cominciava",
        "comincia",
        "cominciato",
      ]),
      gap("Quando ero piccolo, ___ un gatto. (avere, io)", [
        "avevo",
        "ho avuto",
        "ho",
        "avuto",
      ]),
    ],
  },
  {
    id: "ci-with-verbs",
    lesson: 12,
    category: "pronouns",
    title: "Ci: about it, there",
    italian: "La particella ci",
    summary:
      "ci replaces a + a thing or place: pensare a qualcosa → ci penso (I'll think about it), credere a → ci credo, riuscire a → ci riesco, andare a → ci vado. It goes before the verb.",
    examples: [
      {
        it: "Chi porta il cane fuori? Ci penso io!",
        en: "Who takes the dog out? I'll see to it!",
      },
      {
        it: "Vai spesso al mare? Sì, ci vado ogni estate.",
        en: "Do you often go to the seaside? Yes, I go every summer.",
      },
      {
        it: "Credi agli oroscopi? No, non ci credo.",
        en: "Do you believe in horoscopes? No, I don't.",
      },
    ],
    exercises: [
      gap("Pensi alle vacanze? Sì, ___ penso sempre.", [
        "ci",
        "ne",
        "lo",
        "le",
      ]),
      gap("Andavi in campagna dai nonni? Sì, ___ andavo ogni estate.", [
        "ci",
        "ne",
        "la",
        "li",
      ]),
      gap("Credi ai fantasmi? No, non ___ credo.", ["ci", "li", "ne", "gli"]),
      gap("Chi prepara la cena? ___ penso io!", ["Ci", "Lo", "Ne", "La"]),
    ],
  },
  {
    id: "diminutives",
    lesson: 12,
    category: "nouns",
    title: "Small and big: -ino, -one",
    italian: "Gli alterati",
    summary:
      "-ino / -ina makes something small or sweet: gatto → gattino, casa → casetta (also -etto). -one makes it big, and is usually masculine: libro → librone. Some look like this but are other words: il mulino, il bottone.",
    table: [
      ["", "small", "big"],
      ["il tavolo", "il tavolino", "il tavolone"],
      ["il ragazzo", "il ragazzino", "il ragazzone"],
      ["il paese", "il paesino", "il paesone"],
    ],
    examples: [
      {it: "Avevamo un gattino bianco.", en: "We had a little white kitten."},
      {
        it: "Abitavo in un paesino in montagna.",
        en: "I lived in a little village in the mountains.",
      },
      {it: "Che librone!", en: "What a big book!"},
    ],
    exercises: [
      gap("Un piccolo gatto è un ___.", [
        "gattino",
        "gattone",
        "gattetto",
        "gattina",
      ]),
      gap("Un libro molto grande è un ___.", [
        "librone",
        "librino",
        "librona",
        "libretta",
      ]),
      gap("Un piccolo paese è un ___.", [
        "paesino",
        "paesone",
        "paesina",
        "paesetta",
      ]),
      gap("Un ragazzo molto giovane è un ___.", [
        "ragazzino",
        "ragazzone",
        "ragazzina",
        "ragazzetto",
      ]),
    ],
  },

  // Lezione 13
  {
    id: "ne-ne",
    lesson: 13,
    category: "phrases",
    title: "Neither… nor: né… né",
    italian: "Né… né",
    summary:
      "né… né = neither… nor. After the verb you need non: non è né alto né basso. At the start of the sentence, no non: né Anna né Marco sono venuti.",
    examples: [
      {
        it: "Non è né bello né brutto.",
        en: "He's neither good-looking nor ugly.",
      },
      {
        it: "Non bevo né caffè né tè.",
        en: "I drink neither coffee nor tea.",
      },
      {it: "Né lui né lei sanno cucinare.", en: "Neither he nor she can cook."},
    ],
    exercises: [
      gap("Paolo non è ___ alto né basso.", ["né", "o", "e", "non"]),
      gap("Non ho ___ fratelli né sorelle.", ["né", "non", "o", "neanche"]),
      gap("Sara ___ è né timida né antipatica.", [
        "non",
        "né",
        "nessuno",
        "mai",
      ]),
      gap("___ Marco né Luca portano gli occhiali.", [
        "Né",
        "Non",
        "O",
        "Neanche",
      ]),
    ],
  },
  {
    id: "pronominal-verbs",
    lesson: 13,
    category: "verbs",
    title: "Farcela and andarsene",
    italian: "I verbi farcela e andarsene",
    summary:
      "Some verbs have pronouns built in. farcela = to manage: ce la faccio, ce la fai… andarsene = to leave: me ne vado, te ne vai, se ne va… Negative: non ce la faccio più (I can't take any more).",
    table: [
      ["", "farcela", "andarsene"],
      ["io", "ce la faccio", "me ne vado"],
      ["tu", "ce la fai", "te ne vai"],
      ["lui / lei", "ce la fa", "se ne va"],
      ["noi", "ce la facciamo", "ce ne andiamo"],
      ["voi", "ce la fate", "ve ne andate"],
      ["loro", "ce la fanno", "se ne vanno"],
    ],
    examples: [
      {
        it: "Ce la fai a venire alle otto?",
        en: "Can you manage to come at eight?",
      },
      {it: "È tardi, me ne vado.", en: "It's late, I'm off."},
      {it: "Non ce la faccio più!", en: "I can't take any more!"},
    ],
    exercises: [
      gap("Sono stanco, non ___ più. (farcela, io)", [
        "ce la faccio",
        "ce la fa",
        "me la faccio",
        "ce lo faccio",
      ]),
      gap("Questa festa è noiosa, ___. (andarsene, noi)", [
        "ce ne andiamo",
        "ci ne andiamo",
        "ce ne andate",
        "se ne vanno",
      ]),
      gap("Perché ___ già? (andarsene, tu)", [
        "te ne vai",
        "ti ne vai",
        "se ne va",
        "te ne va",
      ]),
      gap("Marco ___ sempre, è molto bravo. (farcela)", [
        "ce la fa",
        "ce la fai",
        "ce lo fa",
        "se la fa",
      ]),
    ],
  },
  {
    id: "sapere-potere",
    lesson: 13,
    category: "verbs",
    title: "Can: sapere or potere?",
    italian: "Sapere e potere",
    summary:
      "sapere + infinitive = can because you know how (a skill): so nuotare. potere = can because it's possible or allowed: oggi non posso nuotare, piove.",
    examples: [
      {it: "Sai suonare il violino?", en: "Can you play the violin?"},
      {it: "Non posso venire, lavoro.", en: "I can't come, I'm working."},
      {it: "Luisa sa cucinare benissimo.", en: "Luisa can cook really well."},
    ],
    exercises: [
      gap("Mio fratello ___ parlare tre lingue.", [
        "sa",
        "può",
        "deve",
        "vuole",
      ]),
      gap("Oggi non ___ uscire, sono malato.", [
        "posso",
        "so",
        "sono",
        "faccio",
      ]),
      gap("___ guidare? Sì, ho la patente.", ["Sai", "Puoi", "Devi", "Fai"]),
      gap("Scusi, ___ aprire la finestra?", ["posso", "so", "sa", "devo"]),
    ],
  },
  {
    id: "as-as",
    lesson: 13,
    category: "nouns",
    title: "As … as: quanto, come",
    italian: "Il comparativo di uguaglianza",
    summary:
      "To say two people are the same: (tanto) + adjective + quanto / come. Elisa è alta quanto Giulio = Elisa è alta come Giulio.",
    examples: [
      {
        it: "Anna è alta quanto sua madre.",
        en: "Anna is as tall as her mother.",
      },
      {
        it: "Luca è simpatico come suo fratello.",
        en: "Luca is as nice as his brother.",
      },
      {
        it: "Sono testardo come mio padre.",
        en: "I'm as stubborn as my father.",
      },
    ],
    exercises: [
      gap("Giulia è magra ___ sua sorella.", ["quanto", "di", "che", "più"]),
      gap("Marco è alto ___ Paolo.", ["come", "di", "che", "del"]),
      gap("Sei gentile ___ tua madre!", ["come", "che", "di", "della"]),
      gap("Questo libro è interessante ___ quello.", [
        "quanto",
        "che",
        "di",
        "del",
      ]),
    ],
  },
  {
    id: "cominciare-finire",
    lesson: 13,
    category: "verbs",
    title: "Started and finished: avere or essere?",
    italian: "Passato prossimo di cominciare e finire",
    summary:
      "With an object (someone starts something) cominciare and finire take avere: ho finito il lavoro. When the thing itself starts or ends, they take essere: il film è finito.",
    examples: [
      {
        it: "Ho cominciato a lavorare a vent'anni.",
        en: "I started working at twenty.",
      },
      {it: "Il concerto è cominciato tardi.", en: "The concert started late."},
      {it: "Le vacanze sono finite!", en: "The holidays are over!"},
    ],
    exercises: [
      gap("Il corso ___ cominciato a settembre.", ["è", "ha", "sono", "hanno"]),
      gap("Marco ___ finito il libro ieri.", ["ha", "è", "hanno", "sono"]),
      gap("La lezione è ___ alle sei.", [
        "finita",
        "finito",
        "finite",
        "finiti",
      ]),
      gap("Noi ___ cominciato a studiare l'italiano.", [
        "abbiamo",
        "siamo",
        "hanno",
        "sono",
      ]),
    ],
  },
  {
    id: "conditional",
    lesson: 13,
    category: "verbs",
    title: "Would: the conditional",
    italian: "Il condizionale presente",
    summary:
      "Endings -ei, -esti, -ebbe, -emmo, -este, -ebbero on the future stem: parlare → parler-, prendere → prender-, dormire → dormir-. Irregular stems: essere sar-, avere avr-, andare andr-, potere potr-, dovere dovr-, volere vorr-, fare far-. Use it to be polite, wish, give advice or guess.",
    table: [
      ["", "parlare", "prendere", "dormire", "volere"],
      ["io", "parlerei", "prenderei", "dormirei", "vorrei"],
      ["tu", "parleresti", "prenderesti", "dormiresti", "vorresti"],
      ["lui / lei", "parlerebbe", "prenderebbe", "dormirebbe", "vorrebbe"],
      ["noi", "parleremmo", "prenderemmo", "dormiremmo", "vorremmo"],
      ["voi", "parlereste", "prendereste", "dormireste", "vorreste"],
      ["loro", "parlerebbero", "prenderebbero", "dormirebbero", "vorrebbero"],
    ],
    examples: [
      {it: "Potresti aiutarmi?", en: "Could you help me?"},
      {
        it: "Al tuo posto non direi niente.",
        en: "In your place I wouldn't say anything.",
      },
      {it: "Mi piacerebbe conoscerlo.", en: "I'd like to meet him."},
      {it: "Dovresti essere più paziente.", en: "You should be more patient."},
    ],
    exercises: [
      gap("___ aprire la finestra, per favore? (potere, tu)", [
        "Potresti",
        "Puoi",
        "Potrei",
        "Potrebbe",
      ]),
      gap("Io ___ un uomo sincero e simpatico. (volere)", [
        "vorrei",
        "volerei",
        "voglio",
        "vorrebbe",
      ]),
      gap("Al tuo posto ___ a casa. (restare, io)", [
        "resterei",
        "restarei",
        "resto",
        "resteresti",
      ]),
      gap("Anna ___ volentieri in vacanza con te. (andare)", [
        "andrebbe",
        "anderebbe",
        "andrei",
        "va",
      ]),
      gap("Voi ___ più tempo in famiglia. (dovere)", [
        "dovreste",
        "dovete",
        "dovresti",
        "dovremmo",
      ]),
      gap("Ragazzi, ___ voglia di uscire stasera? (avere)", [
        "avreste",
        "avete",
        "avereste",
        "avremmo",
      ]),
    ],
  },
  {
    id: "qualcuno-nessuno",
    lesson: 13,
    category: "pronouns",
    title: "Someone and nobody",
    italian: "Qualcuno / nessuno",
    summary:
      "qualcuno = someone, anyone (in questions). nessuno = nobody; after the verb it needs non: non c'è nessuno. At the start, no non: nessuno lo sa.",
    examples: [
      {it: "C'è qualcuno a casa?", en: "Is anyone home?"},
      {it: "Non conosco nessuno qui.", en: "I don't know anyone here."},
      {it: "Nessuno è perfetto.", en: "Nobody is perfect."},
    ],
    exercises: [
      gap("Conosci ___ che parla cinese?", [
        "qualcuno",
        "nessuno",
        "qualche",
        "niente",
      ]),
      gap("Non ho visto ___ alla festa.", [
        "nessuno",
        "qualcuno",
        "niente",
        "qualche",
      ]),
      gap("___ mi capisce!", ["Nessuno", "Non nessuno", "Qualche", "Niente"]),
      gap("Ha telefonato ___ per me?", [
        "qualcuno",
        "nessuno",
        "qualche",
        "alcuno",
      ]),
    ],
  },
];
