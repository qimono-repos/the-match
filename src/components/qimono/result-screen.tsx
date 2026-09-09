import { ArrowRight, RotateCcw } from "lucide-react";
import { AppHeader } from "@/components/qimono/header";
import { Mascot } from "@/components/qimono/mascot";
import { INPUT_CARDS, countBits, type Bit, type ResultKind } from "@/lib/qimono";
import { cn } from "@/lib/utils";

export function ResultScreen({
  values,
  kind,
  onReplay,
  onLearnMore,
}: {
  values: Bit[];
  kind: ResultKind;
  onReplay: () => void;
  onLearnMore: () => void;
}) {
  const { ones, zeros } = countBits(values);
  const balanced = kind === "balanced";

  return (
    <section className="screen-in flex min-h-0 flex-1 flex-col gap-5">
      <AppHeader />

      <div className="pt-2 text-center">
        <div className="mb-3 flex items-center justify-center gap-3 text-pink">
          <Spark />
          <h1 className="font-display text-[1.85rem] font-extrabold tracking-tight text-pink">
            There's a match!
          </h1>
          <Spark />
        </div>
        <p className="text-sm text-muted">Your favorite function is</p>
        <div
          className={cn(
            "mx-auto mt-3 w-full max-w-[280px] rounded-full py-3 text-center font-display text-2xl font-extrabold tracking-widest text-bg",
            balanced ? "pill-balanced" : "pill-constant",
          )}
        >
          {balanced ? "BALANCED" : "CONSTANT"}
        </div>
        <p className="mx-auto mt-4 max-w-[320px] text-sm leading-relaxed text-muted">
          You swiped {ones} {ones === 1 ? "one" : "ones"} and {zeros}{" "}
          {zeros === 1 ? "zero" : "zeros"}.
          {balanced
            ? " A balanced Deutsch–Jozsa function returns 0 for half the inputs and 1 for the other half."
            : " A constant Deutsch–Jozsa function returns the same bit for every input."}
        </p>
      </div>

      <div className="rounded-[24px] border border-border bg-surface/80 px-4 py-4">
        <p className="mb-3 text-sm font-medium text-muted">Your choices</p>
        <div className="grid grid-cols-4 gap-2.5">
          {values.map((bit, i) => (
            <div
              key={INPUT_CARDS[i].symbol}
              className={cn(
                "rounded-2xl border px-1 py-3 text-center",
                bit === 1 ? "border-one/50 bg-one/10" : "border-zero/50 bg-zero/10",
              )}
            >
              <p className="font-mono text-[11px] text-muted">{INPUT_CARDS[i].symbol}</p>
              <p
                className={cn(
                  "mt-1 font-display text-2xl font-extrabold",
                  bit === 1 ? "text-one" : "text-zero",
                )}
              >
                {bit}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-[24px] border border-border bg-surface/80 px-3 py-3">
        <Mascot pose="cheer" className="h-[108px] w-[108px] shrink-0" />
        <p className="text-sm leading-snug text-fg">
          {balanced
            ? "“Perfect balance! You found a balanced function.”"
            : "“Rock solid! You found a constant function.”"}
        </p>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3 pb-1">
        <button
          type="button"
          onClick={onReplay}
          className="flex min-h-[72px] items-center justify-center gap-2 rounded-[18px] border border-border bg-surface-2 px-3 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          <RotateCcw className="size-4 shrink-0" aria-hidden="true" />
          <span>
            <span className="block text-sm font-semibold">Try another</span>
            <span className="block text-xs font-medium text-muted">function</span>
          </span>
        </button>
        <button
          type="button"
          onClick={onLearnMore}
          className="cta-primary flex min-h-[72px] items-center justify-center gap-2 rounded-[18px] px-3 text-left text-bg transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          <span>
            <span className="block text-sm font-semibold">Learn more</span>
            <span className="block text-xs font-medium opacity-80">See the circuit</span>
          </span>
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      <p className="flex items-center justify-center gap-2 pb-1 text-[11px] text-subtle">
        <span className="grid size-5 place-items-center rounded-md bg-primary font-display text-[10px] font-bold text-bg">
          Q
        </span>
        Qimono <span className="text-border">|</span> Quantum Ideas for a Brighter You
      </p>
    </section>
  );
}

function Spark() {
  return (
    <svg width="28" height="18" viewBox="0 0 28 18" fill="none" aria-hidden="true">
      <path d="M2 9h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 3l4 6-4 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 2v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 14v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
