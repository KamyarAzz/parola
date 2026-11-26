import {
  conditionalModals,
  features,
  plans,
  traits,
} from "../../../data/generator/character";
import {
  backgrounds,
  childhoodHabits,
  interruptions,
} from "../../../data/generator/childhood";
import {
  clothes,
  clothesActions,
  colours,
  fits,
  qualities,
} from "../../../data/generator/clothes";
import {names, pronounSubjects} from "../../../data/generator/people";
import type {Subject} from "../../../types";
import {agree, agreeWith, regular} from "../../italian/agreement";
import {prepThe, quello, questo, the} from "../../italian/articles";
import {conditional, imperfect} from "../../italian/tenses";
import {pick, pickTwo} from "../../random";
import {line, template} from "../line";
import {itSubject, somebody} from "../subjects";

/** Words joined with spaces, skipping empty ones. */
const words = (...parts: string[]) => parts.filter(Boolean).join(" ");

const indirectPronouns = ["mi", "ti", "", "ci", "vi", "gli"];

/** Who likes it: "mi", "non ti", "a Marco non", "ad Anna", "a loro". */
function toWhom(s: Subject, not: boolean) {
  const no = not ? "non" : "";
  if (s.name) {
    const a = /^[aeiou]/i.test(s.name) ? "[ad|a]" : "a";
    return words(a, s.name, no);
  }
  const pronoun = words(no, indirectPronouns[s.person]);
  return s.person === 5 ? `[${pronoun}|${words("a loro", no)}]` : pronoun;
}

/** I, you, we, they or a name: who likes something. */
const liker = (): Subject => pick([...pronounSubjects, somebody(), somebody()]);

/** "this jacket" / "those boots", in English and Italian. */
function pointAt() {
  const {noun, plural} = pick(clothes);
  const near = Math.random() < 0.5;
  const en = plural ? noun.enPl : noun.en;
  return {
    noun,
    plural,
    en: `${near ? (plural ? "these" : "this") : plural ? "those" : "that"} ${en}`,
    it: near ? questo(noun, plural) : quello(noun, plural),
  };
}

/** "da piccolo", "da bambine": as a child, agreeing with the subject. */
const asChild = (s: Subject) =>
  `da [${agreeWith(regular("piccol"), s)}|${agreeWith(regular("bambin"), s)}]`;

export const lessons11to13 = [
  // Lezione 11
  template("like-clothes", 11, () => {
    const s = liker();
    const {noun, plural} = pick(clothes);
    const colour = pick(colours);
    const not = Math.random() < 0.3;
    const likes = s.person === 2 ? "likes" : "like";
    const enLike = not ? `${s.person === 2 ? "doesn't" : "don't"} like` : likes;
    const what = `${the(noun, plural)} ${agree(colour, noun.g, plural)}`;
    return line(
      `${s.en} ${enLike} the ${colour.en} ${plural ? noun.enPl : noun.en}.`,
      `${words(toWhom(s, not), plural ? "piacciono" : "piace", what)}.`,
      "piacere: a person + piace / piacciono",
    );
  }),
  template("too-much", 11, () => {
    const thing = pointAt();
    const fit = pick(fits);
    return line(
      `${thing.en} ${thing.plural ? "are" : "is"} too ${fit.en}.`,
      `${thing.it} ${thing.plural ? "sono" : "è"} troppo ${agree(fit, thing.noun.g, thing.plural)}.`,
    );
  }),
  template("try-it-on", 11, () => {
    const thing = pointAt();
    const action = pick(clothesActions);
    const not = Math.random() < 0.4;
    return line(
      `${not ? "don't " : ""}${action.en} ${thing.en}!`,
      `${not ? `non ${action.it}` : action.imperative} ${thing.it}!`,
      "Talking to a friend (tu)",
    );
  }),
  template("compare-clothes", 11, () => {
    const {noun} = pick(clothes.filter((c) => !c.plural));
    const [first, second] = pickTwo(colours);
    const quality = pick(qualities);
    const more = Math.random() < 0.6;
    const other = agree(second, noun.g);
    return line(
      `the ${first.en} ${noun.en} is ${more ? "more" : "less"} ${quality.en} than the ${second.en} one.`,
      `${the(noun)} ${agree(first, noun.g)} è ${more ? "più" : "meno"} ${agree(quality, noun.g)} [di ${noun.g === "f" ? "quella" : "quello"} ${other}|${prepThe("di", noun)} ${other}].`,
    );
  }),

  // Lezione 12
  template("used-to", 12, () => {
    const s = pick([...pronounSubjects, somebody(), somebody()]);
    const habit = pick(childhoodHabits);
    const plural = s.person >= 3;
    return line(
      `as ${plural ? "children" : "a child"}, ${s.en} used to ${habit.en}.`,
      `${asChild(s)} ${words(itSubject(s), imperfect(habit.verb, s.person), habit.rest)}.`,
      "Habits in the past: imperfetto",
    );
  }),
  template("while-something-happened", 12, () => {
    const s = pick(pronounSubjects.filter((p) => p.person !== 5));
    const doing = pick(backgrounds);
    const person = somebody();
    const event = pick(interruptions);
    const was = s.person === 0 ? "was" : "were";
    const past =
      event.aux === "essere"
        ? `è ${agree(regular(event.participle), person.gender ?? "m")}`
        : `ha ${event.participle}`;
    return line(
      `while ${s.en} ${was} ${doing.en}, ${person.name} ${event.en}.`,
      `mentre ${words(itSubject(s), imperfect(doing.verb, s.person), doing.rest)}, [${person.name} ${past}|${past} ${person.name}].`,
    );
  }),

  // Lezione 13
  template("describe-someone", 13, () => {
    const person = somebody();
    const trait = pick(traits);
    const feature = pick(features);
    return line(
      `${person.name} is ${trait.en} and has ${feature.en}.`,
      `${person.name} è ${agree(trait, person.gender ?? "m")} e ha ${feature.it}.`,
    );
  }),
  template("as-as", 13, () => {
    const [first, second] = pickTwo(names);
    const trait = pick(traits);
    return line(
      `${first.name} is as ${trait.en} as ${second.name}.`,
      `${first.name} è ${agree(trait, first.g)} [quanto|come] ${second.name}.`,
    );
  }),
  template("should-would", 13, () => {
    const s = pick([...pronounSubjects, somebody()]);
    const modal = pick(conditionalModals);
    const plan = pick(plans);
    return line(
      `${s.en} ${modal.en} ${plan.en}.`,
      `${words(itSubject(s), conditional(modal.verb, s.person), plan.it)}.`,
      "Conditional: dovrei, vorrei…",
    );
  }),
];
