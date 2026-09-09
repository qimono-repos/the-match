import { useEffect, useState } from "react";
import { CircuitPanel } from "@/components/qimono/circuit-panel";
import { LoadingScreen } from "@/components/qimono/loading-screen";
import { ResultScreen } from "@/components/qimono/result-screen";
import { SwipeScreen } from "@/components/qimono/swipe-screen";
import {
  INPUT_COUNT,
  LOADING_MS,
  consumeNextResult,
  type Bit,
  type Phase,
  type ResultKind,
} from "@/lib/qimono";

export function TheMatchApp() {
  const [phase, setPhase] = useState<Phase>("swipe");
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Bit[]>([]);
  const [kind, setKind] = useState<ResultKind>("balanced");
  const [showCircuit, setShowCircuit] = useState(false);

  const handleCommit = (bit: Bit) => {
    if (values.length >= INPUT_COUNT) return;
    const next = [...values, bit];
    setValues(next);
    if (next.length >= INPUT_COUNT) {
      setPhase("loading");
    } else {
      setStep(next.length);
    }
  };

  useEffect(() => {
    if (phase !== "loading") return;
    const id = window.setTimeout(() => {
      setKind(consumeNextResult());
      setPhase("result");
    }, LOADING_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  const replay = () => {
    setShowCircuit(false);
    setValues([]);
    setStep(0);
    setPhase("swipe");
  };

  return (
    <main className="flex min-h-dvh items-stretch justify-center px-0 py-0 md:items-center md:px-4 md:py-6">
      <div className="phone-shell relative flex min-h-dvh w-full max-w-[430px] flex-col overflow-x-hidden overflow-y-auto bg-bg px-5 pt-5 pb-20 md:min-h-[780px] md:rounded-[36px] md:pb-8">
        {phase === "swipe" ? <SwipeScreen step={step} onCommit={handleCommit} /> : null}
        {phase === "loading" ? <LoadingScreen /> : null}
        {phase === "result" ? (
          <ResultScreen
            values={values}
            kind={kind}
            onReplay={replay}
            onLearnMore={() => setShowCircuit(true)}
          />
        ) : null}
        {showCircuit ? <CircuitPanel onClose={() => setShowCircuit(false)} /> : null}
      </div>
    </main>
  );
}
