import type {Scenario} from "../../types";
import {cue, say} from "./steps";

// Nuovo Espresso 2, lessons 1–3 (11–13 here).
export const scenariosLessons11to13: Scenario[] = [
  // Lezione 11
  {
    id: "clothes-shop",
    lesson: 11,
    format: "dialogue",
    title: "In a clothes shop",
    italian: "Cerco un pullover",
    intro: "You're buying a jumper. The shop assistant uses Lei.",
    steps: [
      cue("Commessa", "Buongiorno, desidera?", "Good morning, can I help you?"),
      say(
        "Good morning. I'm looking for a jumper for me.",
        "Buongiorno. Cerco un [maglione|pullover] per me.",
      ),
      cue("Commessa", "Che taglia porta?", "What size are you?"),
      say("I'm a 48, I think.", "(Porto la) 48, credo."),
      cue(
        "Commessa",
        "Le piace questo grigio di lana?",
        "Do you like this grey woollen one?",
      ),
      say(
        "Mmm… it seems a bit too young to me.",
        "(Mah,) mi sembra un po' troppo giovanile.",
      ),
      cue("Commessa", "Allora provi questo blu.", "Then try this blue one."),
      say("How much does it cost?", "Quanto costa?"),
      cue("Commessa", "80 euro.", "80 euros."),
      say(
        "OK. If it doesn't fit, can I change it?",
        "Va bene. Se non va bene, posso cambiarlo?",
      ),
    ],
  },
  {
    id: "what-to-wear",
    lesson: 11,
    format: "dialogue",
    title: "What should I wear?",
    italian: "Che cosa mi metto?",
    intro: "A friend is packing for a week in the mountains. Give advice.",
    steps: [
      cue(
        "Luca",
        "Che cosa porto in montagna?",
        "What shall I take to the mountains?",
      ),
      say(
        "Take a warm coat, it's cold up there!",
        "Porta un cappotto [pesante|caldo], [lassù|lì|in montagna] fa freddo!",
        "Imperative for tu: portare → porta",
      ),
      cue("Luca", "E le scarpe da ginnastica?", "And trainers?"),
      say(
        "Don't take trainers, take boots.",
        "Non portare le scarpe da ginnastica, porta gli [scarponi|stivali].",
      ),
      cue("Luca", "Il costume da bagno serve?", "Do I need a swimsuit?"),
      say(
        "Yes, the hotel has a swimming pool.",
        "Sì, l'albergo ha la piscina.",
      ),
      say(
        "And buy some gloves, they're on sale!",
        "E compra dei guanti, sono in saldo!",
      ),
    ],
  },
  {
    id: "do-you-like-it",
    lesson: 11,
    format: "drill",
    title: "Do you like it?",
    italian: "Ti piace? Gli piace?",
    intro: "Talk about what people like and how clothes look.",
    steps: [
      say("Anna likes red shoes.", "[Ad|A] Anna piacciono le scarpe rosse."),
      say("Marco doesn't like ties.", "A Marco non piacciono le cravatte."),
      say("Do you like this skirt, madam?", [
        "Signora, Le piace questa gonna?",
        "Le piace questa gonna, signora?",
      ]),
      say("This jacket suits you. (informal)", "Questa giacca ti sta bene."),
      say(
        "Those trousers are too tight.",
        "Quei pantaloni sono troppo stretti.",
      ),
      say(
        "The black coat is more elegant than the grey one.",
        "Il cappotto nero è più elegante di quello grigio.",
      ),
    ],
  },

  // Lezione 12
  {
    id: "when-i-was-little",
    lesson: 12,
    format: "text",
    title: "When I was little",
    italian: "Quando ero piccolo",
    intro: "Write a few lines about your childhood for a class blog.",
    steps: [
      say(
        "When I was little I lived in the countryside.",
        "Quando ero [piccolo|piccola] [abitavo|vivevo] in campagna.",
      ),
      say(
        "We had a big house and a lot of animals.",
        "Avevamo una casa grande e tanti animali.",
      ),
      say(
        "I played outdoors all day with my brother.",
        "Giocavo all'aperto tutto il giorno con mio fratello.",
      ),
      say(
        "Every summer we went to the seaside with our grandparents.",
        "Ogni estate andavamo al mare con i nostri nonni.",
      ),
      say(
        "I was a very lively child.",
        "Ero [un bambino molto vivace|una bambina molto vivace].",
      ),
      say(
        "One day my father brought home a puppy.",
        "Un giorno mio padre ha portato a casa un cagnolino.",
        "One event: passato prossimo",
      ),
    ],
  },
  {
    id: "childhood-chat",
    lesson: 12,
    format: "dialogue",
    title: "Did you have a pet?",
    italian: "Avevi un animale?",
    intro: "A friend asks about your childhood.",
    steps: [
      cue(
        "Marcella",
        "Da piccolo avevi un animale?",
        "Did you have a pet as a child?",
      ),
      say(
        "Yes, we had a cat called Micio.",
        "Sì, avevamo un gatto che si chiamava Micio.",
      ),
      cue("Marcella", "E dove abitavi?", "And where did you live?"),
      say("In a small town near Bologna.", "In un paesino vicino a Bologna."),
      cue(
        "Marcella",
        "Che cosa facevi il pomeriggio?",
        "What did you do in the afternoons?",
      ),
      say(
        "I usually did my homework, then I played football.",
        "Di solito facevo i compiti, poi giocavo a calcio.",
      ),
      cue("Marcella", "Ti piaceva la scuola?", "Did you like school?"),
      say(
        "Not much, I was quite shy.",
        "Non molto, ero abbastanza [timido|timida].",
      ),
    ],
  },
  {
    id: "used-to-or-once",
    lesson: 12,
    format: "drill",
    title: "Used to, or once?",
    italian: "Imperfetto o passato prossimo",
    intro: "Habits take the imperfect, single events the passato prossimo.",
    steps: [
      say(
        "We usually went to the mountains.",
        "Di solito andavamo in montagna.",
      ),
      say(
        "Once we went to Sardinia.",
        "Una volta siamo [andati|andate] in Sardegna.",
      ),
      say(
        "While I was reading, the phone rang.",
        "Mentre leggevo, è suonato il telefono.",
      ),
      say(
        "My grandmother always told stories.",
        "Mia nonna raccontava sempre delle storie.",
      ),
      say(
        "Suddenly it started to rain.",
        "All'improvviso è cominciato a piovere.",
      ),
      say(
        "Do you remember your first teacher? (informal)",
        "Ti ricordi la tua prima maestra?",
      ),
    ],
  },

  // Lezione 13
  {
    id: "describe-someone",
    lesson: 13,
    format: "text",
    title: "My best friend",
    italian: "Il mio migliore amico",
    intro: "Describe a friend: looks first, then character.",
    steps: [
      say(
        "My friend Paolo is tall and thin.",
        "Il mio amico Paolo è alto e magro.",
      ),
      say(
        "He has short dark hair and green eyes.",
        "Ha i capelli corti e [scuri|neri] e gli occhi verdi.",
      ),
      say(
        "He wears glasses and has a beard.",
        "Porta gli occhiali e ha la barba.",
      ),
      say(
        "He's very nice and generous, but a bit stubborn.",
        "È molto simpatico e generoso, ma un po' testardo.",
      ),
      say("He's neither lazy nor boring.", "Non è né pigro né noioso."),
      say(
        "He's as funny as his brother.",
        "È divertente [quanto|come] suo fratello.",
      ),
    ],
  },
  {
    id: "polite-requests",
    lesson: 13,
    format: "dialogue",
    title: "Could you do me a favour?",
    italian: "Mi faresti un favore?",
    intro: "You ask a friend for help and give some advice back.",
    steps: [
      say(
        "Could you help me this evening? (informal)",
        "Potresti aiutarmi stasera?",
        "Conditional to be polite",
      ),
      cue(
        "Anita",
        "Stasera non ce la faccio, ho troppo lavoro.",
        "I can't manage this evening, I've got too much work.",
      ),
      say("Then would you have time tomorrow?", "Allora avresti tempo domani?"),
      cue(
        "Anita",
        "Sì, domani va bene. Ma sono stanchissima…",
        "Yes, tomorrow is fine. But I'm really tired…",
      ),
      say("You should rest more.", "Dovresti riposarti di più."),
      say(
        "In your place I'd go on holiday.",
        "Al tuo posto andrei in vacanza.",
      ),
      cue(
        "Anita",
        "Hai ragione! Me ne vado al mare!",
        "You're right! I'm off to the seaside!",
      ),
    ],
  },
  {
    id: "someone-nobody",
    lesson: 13,
    format: "drill",
    title: "Someone, nobody, neither",
    italian: "Qualcuno, nessuno, né… né",
    intro: "Short sentences about people.",
    steps: [
      say("Is anyone at home?", "C'è qualcuno a casa?"),
      say("I don't know anyone here.", "Non conosco nessuno qui."),
      say("Nobody is perfect.", "Nessuno è perfetto."),
      say("Can you swim? (informal)", "Sai nuotare?", "A skill: sapere"),
      say(
        "The film started at nine.",
        "Il film è [cominciato|iniziato] alle nove.",
      ),
      say("It's late, I'm leaving.", "È tardi, me ne vado."),
    ],
  },
];
