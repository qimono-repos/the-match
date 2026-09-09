import { useEffect, useState } from "react";
import { Check, Circle, Cpu } from "lucide-react";
import { AppHeader } from "@/components/qimono/header";
import { Mascot } from "@/components/qimono/mascot";
import { ProgressDots } from "@/components/qimono/progress-dots";
import { LOADING_MS, LOADING_STEPS } from "@/lib/qimono";
import { cn } from "@/lib/utils";

export function LoadingScreen() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const started = Date.now();
    const id = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const next = Math.min(
        LOADING_STEPS.length - 1,
        Math.floor((elapsed / LOADING_MS) * LOADING_STEPS.length),
      );
      setActive(next);
    }, 80);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="screen-in flex min-h-0 flex-1 flex-col gap-5">
      <AppHeader />
      <ProgressDots current={3} complete />
      <p className="text-center text-xs font-medium tracking-wide text-primary-soft">
        All inputs set!
      </p>

      <div className="text-center">
        <h1 className="text-[1.7rem] leading-tight font-bold tracking-tight">
          Processing your function...
        </h1>
        <p className="mt-2 text-sm text-muted">Please wait while we connect to IBM compute</p>
        <p className="mt-1 text-xs text-subtle">Running the Deutsch–Jozsa algorithm</p>
      </div>

      <div className="relative mx-auto mt-2 grid h-[250px] w-[250px] place-items-center">
        <span className="orbit absolute inset-3 rounded-full border border-primary/40" />
        <span className="orbit-delay absolute inset-8 rounded-full border border-dashed border-pink/35" />
        <span
          className="absolute inset-0 rounded-full opacity-70"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--color-primary) 22%, transparent) 0%, transparent 64%)",
          }}
        />
        <Mascot pose="meditate" className="relative z-10 h-[210px] w-[210px]" />
        <span className="absolute right-3 bottom-8 z-10 grid size-12 place-items-center rounded-2xl border border-card-line bg-surface-2 text-primary-soft">
          <Cpu className="size-5" aria-hidden="true" />
        </span>
      </div>

      <ul className="mt-1 space-y-3 rounded-[24px] border border-border bg-surface/80 px-5 py-4">
        {LOADING_STEPS.map((label, i) => {
          const done = i < active;
          const current = i === active;
          return (
            <li key={label} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-3 text-sm">
                {done ? (
                  <Check className="size-4 text-one" strokeWidth={2.6} aria-hidden="true" />
                ) : current ? (
                  <span className="pulse-dot size-2.5 rounded-full bg-primary" aria-hidden="true" />
                ) : (
                  <Circle className="size-4 text-subtle" aria-hidden="true" />
                )}
                <span className={cn(done || current ? "text-fg" : "text-subtle")}>{label}</span>
              </span>
              <span className="font-mono text-xs text-subtle">
                {done ? "done" : current ? "···" : ""}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto pb-2 text-center">
        <p className="font-display text-lg font-semibold text-primary-soft">Almost there!</p>
        <p className="mt-1 text-sm text-muted">Quantum compute in progress...</p>
        <div className="mx-auto mt-3 h-1 w-40 overflow-hidden rounded-full bg-surface-2">
          <div className="shimmer h-full w-full rounded-full" />
        </div>
      </div>
    </section>
  );
}
