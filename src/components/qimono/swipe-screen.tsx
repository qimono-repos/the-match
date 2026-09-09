import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { AppHeader } from "@/components/qimono/header";
import { Mascot } from "@/components/qimono/mascot";
import { ProgressDots } from "@/components/qimono/progress-dots";
import { INPUT_CARDS, INPUT_COUNT, type Bit } from "@/lib/qimono";
import { cn } from "@/lib/utils";

const COMMIT_PX = 96;
const COMMIT_VX = 0.55;
const FLY_MS = 280;

export function SwipeScreen({
  step,
  onCommit,
}: {
  step: number;
  onCommit: (bit: Bit) => void;
}) {
  const card = INPUT_CARDS[step];
  const remaining = INPUT_COUNT - step;
  const [dragX, setDragX] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [exiting, setExiting] = useState<"left" | "right" | null>(null);
  const exitingRef = useRef(false);
  const pointer = useRef<{
    id: number;
    startX: number;
    startY: number;
    lastX: number;
    lastT: number;
    vx: number;
  } | null>(null);

  useEffect(() => {
    setDragX(0);
    setDragY(0);
    setExiting(null);
    exitingRef.current = false;
  }, [step]);

  const commit = useCallback(
    (dir: "left" | "right") => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      setExiting(dir);
      const bit: Bit = dir === "left" ? 0 : 1;
      window.setTimeout(() => onCommit(bit), FLY_MS);
    },
    [onCommit],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key === "0") {
        event.preventDefault();
        commit("left");
      }
      if (event.key === "ArrowRight" || event.key === "1") {
        event.preventDefault();
        commit("right");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commit]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (exitingRef.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointer.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastT: performance.now(),
      vx: 0,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const p = pointer.current;
    if (!p || p.id !== event.pointerId || exitingRef.current) return;
    const now = performance.now();
    const dt = Math.max(1, now - p.lastT);
    p.vx = (event.clientX - p.lastX) / dt;
    p.lastX = event.clientX;
    p.lastT = now;
    setDragX(event.clientX - p.startX);
    setDragY(event.clientY - p.startY);
  };

  const endPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const p = pointer.current;
    if (!p || p.id !== event.pointerId) return;
    pointer.current = null;
    if (exitingRef.current) return;
    const should = Math.abs(dragX) > COMMIT_PX || Math.abs(p.vx) > COMMIT_VX;
    if (should) {
      commit(dragX > 0 || p.vx > 0 ? "right" : "left");
    } else {
      setDragX(0);
      setDragY(0);
    }
  };

  const intent: "left" | "right" | null =
    exiting ?? (Math.abs(dragX) > 28 ? (dragX > 0 ? "right" : "left") : null);
  const stampOpacity = Math.min(1, Math.abs(dragX) / 120);

  return (
    <section className="screen-in flex min-h-0 flex-1 flex-col gap-4">
      <AppHeader />
      <ProgressDots current={step} />
      <p className="text-center text-xs font-medium tracking-wide text-muted">
        Input {step + 1} of {INPUT_COUNT}
      </p>

      <div className="text-center">
        <h1 className="text-[1.85rem] leading-tight font-bold tracking-tight">{card.title}</h1>
        <p className="mt-1 text-sm text-muted">Swipe to set f(x) for this input</p>
      </div>

      <div className="relative mx-auto mt-1 aspect-[300/340] w-full max-w-[300px]">
        {remaining > 2 ? (
          <div
            className="swipe-card absolute inset-x-6 top-7 bottom-0 rounded-[28px] border border-card-line opacity-35"
            aria-hidden="true"
          />
        ) : null}
        {remaining > 1 ? (
          <div
            className="swipe-card absolute inset-x-3 top-3.5 bottom-0 rounded-[28px] border border-card-line opacity-60"
            aria-hidden="true"
          />
        ) : null}

        <div
          className={cn(
            "swipe-card absolute inset-0 touch-none rounded-[28px] border border-card-line select-none",
            exiting === "left" && "fly-left",
            exiting === "right" && "fly-right",
            !exiting && "transition-transform duration-150 ease-out",
          )}
          style={
            exiting
              ? undefined
              : {
                  transform: `translate3d(${dragX}px, ${dragY * 0.18}px, 0) rotate(${dragX * 0.07}deg)`,
                }
          }
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
        >
          {intent === "left" ? (
            <span
              className="stamp-in absolute top-5 left-5 rounded-xl border-2 border-zero px-3 py-1 font-display text-2xl font-extrabold text-zero"
              style={{ opacity: exiting ? 1 : stampOpacity }}
            >
              0
            </span>
          ) : null}
          {intent === "right" ? (
            <span
              className="stamp-in absolute top-5 right-5 rounded-xl border-2 border-one px-3 py-1 font-display text-2xl font-extrabold text-one"
              style={{ opacity: exiting ? 1 : stampOpacity }}
            >
              1
            </span>
          ) : null}

          <div className="flex h-full flex-col items-center px-6 pt-5 pb-4">
            <p className="font-display text-[2rem] leading-none font-bold tracking-tight">
              {card.symbol}
            </p>
            <p className="mt-1 text-center text-sm text-muted">{card.member}</p>
            <div className="relative mt-1 flex flex-1 items-center justify-center">
              <Mascot pose="think" className="h-[168px] w-[168px]" />
              <span
                className="absolute top-4 right-5 font-display text-3xl leading-none font-bold text-primary-soft"
                aria-hidden="true"
              >
                ?
              </span>
            </div>
            <p className="font-display text-lg font-semibold">What is f({card.symbol})?</p>
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-start justify-center gap-10">
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            aria-label={`Swipe left, set f(${card.symbol}) to 0`}
            className="btn-zero grid size-[72px] place-items-center rounded-full text-bg transition-transform duration-150 ease-out active:scale-[0.96]"
            onClick={() => commit("left")}
            disabled={Boolean(exiting)}
          >
            <ArrowLeft className="size-7" strokeWidth={2.6} />
          </button>
          <p className="text-center text-[11px] leading-tight font-medium text-zero">
            Swipe Left
            <br />
            <span className="font-mono">
              f({card.symbol}) = 0
            </span>
          </p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            aria-label={`Swipe right, set f(${card.symbol}) to 1`}
            className="btn-one grid size-[72px] place-items-center rounded-full text-bg transition-transform duration-150 ease-out active:scale-[0.96]"
            onClick={() => commit("right")}
            disabled={Boolean(exiting)}
          >
            <ArrowRight className="size-7" strokeWidth={2.6} />
          </button>
          <p className="text-center text-[11px] leading-tight font-medium text-one">
            Swipe Right
            <br />
            <span className="font-mono">
              f({card.symbol}) = 1
            </span>
          </p>
        </div>
      </div>

      <div className="mt-auto flex items-start gap-3 rounded-[20px] border border-border bg-surface/80 px-4 py-3">
        <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary-soft" aria-hidden="true" />
        <p className="text-sm leading-snug text-muted">
          You'll set the output for 4 inputs. Then we'll see if your favorite function is
          constant or balanced!
        </p>
      </div>
    </section>
  );
}
