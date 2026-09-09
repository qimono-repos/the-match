export const INPUT_COUNT = 4;
export const LOADING_MS = 3000;
export const RESULT_STORAGE_KEY = "qimono-next-result";

export type Bit = 0 | 1;
export type ResultKind = "balanced" | "constant";
export type Phase = "swipe" | "loading" | "result";
export type MascotPose = "think" | "meditate" | "cheer";

export interface InputCard {
  index: number;
  symbol: string;
  title: string;
  member: string;
}

export const INPUT_CARDS: InputCard[] = [
  {
    index: 0,
    symbol: "x₁",
    title: "Meet input #1",
    member: "First member of your population",
  },
  {
    index: 1,
    symbol: "x₂",
    title: "Meet input #2",
    member: "Second member of your population",
  },
  {
    index: 2,
    symbol: "x₃",
    title: "Meet input #3",
    member: "Third member of your population",
  },
  {
    index: 3,
    symbol: "x₄",
    title: "Meet input #4",
    member: "Fourth member of your population",
  },
];

export const LOADING_STEPS = [
  "Connecting to IBM Quantum",
  "Preparing superposition",
  "Applying your oracle",
  "Measuring result",
] as const;

export function peekNextResult(): ResultKind {
  if (typeof window === "undefined") return "balanced";
  try {
    const stored = window.localStorage.getItem(RESULT_STORAGE_KEY);
    return stored === "constant" ? "constant" : "balanced";
  } catch {
    return "balanced";
  }
}

export function consumeNextResult(): ResultKind {
  const current = peekNextResult();
  const next: ResultKind = current === "balanced" ? "constant" : "balanced";
  try {
    window.localStorage.setItem(RESULT_STORAGE_KEY, next);
  } catch {
    /* ignore quota / private mode */
  }
  return current;
}

export function countBits(values: Bit[]) {
  const ones = values.filter((v) => v === 1).length;
  return { ones, zeros: values.length - ones };
}

export function ordinalWord(index: number) {
  return ["first", "second", "third", "fourth"][index] ?? `${index + 1}th`;
}
