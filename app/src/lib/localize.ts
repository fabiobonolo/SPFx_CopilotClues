import type { Question } from "@/data/questions";
import { QUESTION_TEXTS, type QText } from "@/i18n/questions";
import { catalogText } from "@/data/catalog";
import { useLang, type Lang } from "@/lib/i18n";

// Übersetzte Anzeige einer Frage. Die Spiellogik arbeitet weiter mit den deutschen
// Originaltexten; Antworten und Begründungen werden über ihre Position zugeordnet.

export interface LocalizedQuestion {
  product: string;
  question: string;
  clues: string[];
  explanation: string;
  reviewReason: string | null;
  correctAnswer: string;
  /** Übersetzt eine (deutsche) Antwortoption der Frage. */
  answer: (de: string) => string;
  /** Übersetzt eine (deutsche) Begründung der Frage. */
  why: (de: string) => string;
}

function textFor(q: Question, lang: Lang): QText | undefined {
  const t = QUESTION_TEXTS[lang]?.[q.id] ?? catalogText(lang, q.id);
  if (!t) return undefined;
  return t;
}

export function localizeQuestion(q: Question, lang: Lang): LocalizedQuestion {
  const t = textFor(q, lang);
  const clues = t && t.clues.length === q.clues.length ? t.clues : q.clues;
  const answers = t && t.answers.length === q.answers.length ? t.answers : q.answers;
  const whys = t && t.why.length === q.why.length ? t.why : q.why;
  const answer = (de: string) => {
    const i = q.answers.indexOf(de);
    return i >= 0 ? (answers[i] ?? de) : de;
  };
  const why = (de: string) => {
    const i = q.why.indexOf(de);
    return i >= 0 ? (whys[i] ?? de) : de;
  };
  return {
    product: t?.product || q.product,
    question: t?.question || q.question,
    clues,
    explanation: t?.explanation || q.explanation,
    reviewReason: q.reviewReason ? (t?.reviewReason ?? q.reviewReason) : q.reviewReason,
    correctAnswer: answer(q.correctAnswer),
    answer,
    why,
  };
}

export function useLocalizedQuestion(q: Question): LocalizedQuestion {
  return localizeQuestion(q, useLang());
}

export function useLocalizer(): (q: Question) => LocalizedQuestion {
  const lang = useLang();
  return (q) => localizeQuestion(q, lang);
}
