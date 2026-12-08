import { create } from "zustand";
import { shuffle, type Question } from "@/data/questions";
import {
  CLUE_POINTS,
  PROMPT_CHECK_POINTS,
  WHY_BONUS,
  WRONG_PENALTY,
  decisionPoints,
  type RoundConfig,
} from "@/lib/scoring";
import { useProgressStore } from "@/lib/progress";
import { m, type Msg } from "@/lib/i18n";

export const PROMPT_CRITERIA: Msg[] = [
  m(
    "Ziel: Was soll am Ende vorliegen?",
    "Goal: what should the result be?",
    "Objectif : que doit-on obtenir à la fin ?",
    "Obiettivo: cosa deve esserci alla fine?",
  ),
  m(
    "Kontext und Quellen: Worauf soll sich Copilot stützen?",
    "Context and sources: what should Copilot rely on?",
    "Contexte et sources : sur quoi Copilot doit-il s'appuyer ?",
    "Contesto e fonti: su cosa deve basarsi Copilot?",
  ),
  m("Format: Umfang, Struktur, Zielgruppe", "Format: length, structure, audience", "Format : longueur, structure, public", "Formato: lunghezza, struttura, destinatari"),
  m(
    "Prüfschritt: Was kontrolliere ich danach?",
    "Check: what will I verify afterwards?",
    "Vérification : que vais-je contrôler ensuite ?",
    "Verifica: cosa controllo dopo?",
  ),
];

export interface ChallengeState {
  qid: string;
  options: string[];
  cluesShown: number;
  wrong: string[];
  phase: "answer" | "review";
  solved: boolean;
  mainPoints: number;
  whyOptions: string[];
  whyPicked: string | null;
  prompt: string;
  checks: boolean[];
  recorded: boolean;
}

export interface ActiveRound {
  id: string;
  config: RoundConfig;
  questions: Question[];
  challenges: ChallengeState[];
  index: number;
  streak: number;
  bestStreak: number;
  finished: boolean;
}

export function challengeTotal(q: Question, c: ChallengeState): number {
  const why = c.whyPicked !== null && c.whyPicked === q.why[0] ? WHY_BONUS : 0;
  const prompt = c.checks.filter(Boolean).length * PROMPT_CHECK_POINTS;
  return c.mainPoints + why + prompt;
}

interface RoundStore {
  round: ActiveRound | null;
  start: (config: RoundConfig, questions: Question[]) => void;
  answer: (option: string) => void;
  revealClue: () => void;
  pickWhy: (option: string) => void;
  setPrompt: (text: string) => void;
  toggleCheck: (i: number) => void;
  next: () => void;
  abandon: () => void;
}

function updateCurrent(round: ActiveRound, fn: (c: ChallengeState, q: Question) => ChallengeState): ActiveRound {
  const challenges = round.challenges.map((c, i) => (i === round.index ? fn(c, round.questions[i]) : c));
  return { ...round, challenges };
}

function keepOrder(q: Question): boolean {
  return q.mode === "tool-or-task" || q.type === "Myth or Fact" || (q.type === "Entscheide dich" && q.answers.length <= 2);
}

export const useRoundStore = create<RoundStore>((set, get) => ({
  round: null,

  start: (config, questions) =>
    set({
      round: {
        id: `r-${Date.now().toString(36)}`,
        config,
        questions,
        index: 0,
        streak: 0,
        bestStreak: 0,
        finished: false,
        challenges: questions.map((q) => ({
          qid: q.id,
          options: keepOrder(q) ? [...q.answers] : shuffle(q.answers),
          cluesShown: q.mode === "who-am-i" ? 1 : q.clues.length,
          wrong: [],
          phase: "answer",
          solved: false,
          mainPoints: 0,
          whyOptions: shuffle(q.why),
          whyPicked: null,
          prompt: "",
          checks: PROMPT_CRITERIA.map(() => false),
          recorded: false,
        })),
      },
    }),

  answer: (option) => {
    const round = get().round;
    if (!round) return;
    const q = round.questions[round.index];
    const c = round.challenges[round.index];
    if (c.phase !== "answer" || c.wrong.includes(option)) return;
    const correct = option === q.correctAnswer;
    let streak = round.streak;
    let next: ChallengeState;
    if (q.mode === "who-am-i") {
      if (correct) {
        next = {
          ...c,
          phase: "review",
          solved: true,
          mainPoints: CLUE_POINTS[c.cluesShown - 1] - WRONG_PENALTY * c.wrong.length,
        };
        streak += 1;
      } else if (c.cluesShown < q.clues.length) {
        // Falsche Antwort: Abzug und automatisch ein weiterer Hinweis.
        next = { ...c, wrong: [...c.wrong, option], cluesShown: c.cluesShown + 1 };
      } else {
        next = {
          ...c,
          wrong: [...c.wrong, option],
          phase: "review",
          solved: false,
          mainPoints: -WRONG_PENALTY * (c.wrong.length + 1),
        };
        streak = 0;
      }
    } else if (correct) {
      next = { ...c, phase: "review", solved: true, mainPoints: decisionPoints(q.difficulty) };
      streak += 1;
    } else {
      next = { ...c, wrong: [option], phase: "review", solved: false, mainPoints: -WRONG_PENALTY };
      streak = 0;
    }
    set({
      round: {
        ...updateCurrent(round, () => next),
        streak,
        bestStreak: Math.max(round.bestStreak, streak),
      },
    });
  },

  revealClue: () => {
    const round = get().round;
    if (!round) return;
    set({
      round: updateCurrent(round, (c, q) =>
        c.phase === "answer" && c.cluesShown < q.clues.length ? { ...c, cluesShown: c.cluesShown + 1 } : c,
      ),
    });
  },

  pickWhy: (option) => {
    const round = get().round;
    if (!round) return;
    set({ round: updateCurrent(round, (c) => (c.whyPicked === null ? { ...c, whyPicked: option } : c)) });
  },

  setPrompt: (text) => {
    const round = get().round;
    if (!round) return;
    set({ round: updateCurrent(round, (c) => ({ ...c, prompt: text })) });
  },

  toggleCheck: (i) => {
    const round = get().round;
    if (!round) return;
    set({
      round: updateCurrent(round, (c) => ({ ...c, checks: c.checks.map((v, j) => (j === i ? !v : v)) })),
    });
  },

  next: () => {
    const round = get().round;
    if (!round) return;
    const q = round.questions[round.index];
    const c = round.challenges[round.index];
    if (c.phase !== "review") return;
    const progress = useProgressStore.getState();
    if (!c.recorded) {
      progress.recordAttempt({
        qid: q.id,
        ts: Date.now(),
        solved: c.solved,
        points: challengeTotal(q, c),
        whyCorrect: c.whyPicked === null ? null : c.whyPicked === q.why[0],
        promptChecks: c.checks.filter(Boolean).length,
        skill: q.skill,
        category: q.category,
        mode: q.mode,
        audience: q.audience,
      });
    }
    const challenges = round.challenges.map((x, i) => (i === round.index ? { ...x, recorded: true } : x));
    const last = round.index >= round.questions.length - 1;
    if (last) {
      const total = round.questions.reduce((s, qq, i) => s + challengeTotal(qq, challenges[i]), 0);
      progress.recordRound({
        id: round.id,
        ts: Date.now(),
        role: round.config.role,
        mode: round.config.mode,
        family: round.config.family,
        total,
        correct: challenges.filter((x) => x.solved).length,
        count: challenges.length,
      });
      set({ round: { ...round, challenges, finished: true } });
    } else {
      set({ round: { ...round, challenges, index: round.index + 1 } });
    }
  },

  abandon: () => set({ round: null }),
}));
