import { X } from "lucide-react";

export function CircuitPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col bg-bg/85 p-4 backdrop-blur-sm">
      <section className="screen-in mt-auto flex max-h-full flex-col overflow-auto rounded-[28px] border border-border bg-bg-elevated px-5 py-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium tracking-wide text-primary-soft">See the circuit</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight">Deutsch–Jozsa</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full border border-border bg-surface text-fg transition-transform duration-150 ease-out active:scale-[0.96]"
            aria-label="Close circuit"
          >
            <X className="size-4" />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-muted">
          With one quantum query, Deutsch–Jozsa tells whether a promised function f is constant
          (same output for every input) or balanced (half zeros, half ones).
        </p>

        <div className="mt-4 overflow-x-auto rounded-[22px] border border-border bg-surface px-3 py-4">
          <CircuitSvg />
        </div>

        <ol className="mt-4 space-y-2 text-sm text-muted">
          <li>
            <span className="font-medium text-fg">1. Superposition.</span> Hadamard gates put the
            input register into every possible x at once.
          </li>
          <li>
            <span className="font-medium text-fg">2. Oracle.</span> U<sub>f</sub> writes f(x) into
            the phase of each amplitude.
          </li>
          <li>
            <span className="font-medium text-fg">3. Interfere.</span> Hadamards again. Measure the
            all-zero string for constant; anything else is balanced.
          </li>
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="cta-primary mt-5 min-h-12 w-full rounded-[18px] text-sm font-semibold text-bg transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          Back to your match
        </button>
      </section>
    </div>
  );
}

function CircuitSvg() {
  return (
    <svg
      viewBox="0 0 360 168"
      className="mx-auto h-auto w-full min-w-[300px] text-fg"
      role="img"
      aria-label="Deutsch-Jozsa circuit with two input qubits and one ancilla"
    >
      <text x="8" y="38" className="fill-muted" fontSize="12" fontFamily="JetBrains Mono, monospace">
        |0⟩
      </text>
      <text x="8" y="88" className="fill-muted" fontSize="12" fontFamily="JetBrains Mono, monospace">
        |0⟩
      </text>
      <text x="8" y="138" className="fill-muted" fontSize="12" fontFamily="JetBrains Mono, monospace">
        |1⟩
      </text>

      <line x1="40" y1="34" x2="320" y2="34" stroke="currentColor" strokeOpacity="0.45" />
      <line x1="40" y1="84" x2="320" y2="84" stroke="currentColor" strokeOpacity="0.45" />
      <line x1="40" y1="134" x2="320" y2="134" stroke="currentColor" strokeOpacity="0.45" />

      <Gate x={58} y={18} label="H" />
      <Gate x={58} y={68} label="H" />
      <Gate x={58} y={118} label="H" />

      <rect
        x="128"
        y="10"
        width="88"
        height="140"
        rx="14"
        fill="color-mix(in oklab, #8b6cff 16%, transparent)"
        stroke="#8b6cff"
      />
      <text
        x="172"
        y="84"
        textAnchor="middle"
        fill="#c4b4ff"
        fontSize="16"
        fontFamily="Syne, Outfit, sans-serif"
        fontWeight="700"
      >
        Uf
      </text>
      <text
        x="172"
        y="104"
        textAnchor="middle"
        fill="#9aa3d0"
        fontSize="10"
        fontFamily="Outfit, sans-serif"
      >
        oracle
      </text>

      <Gate x={238} y={18} label="H" />
      <Gate x={238} y={68} label="H" />
      <Gate x={238} y={118} label="H" />

      <Meter x={292} y={20} />
      <Meter x={292} y={70} />
    </svg>
  );
}

function Gate({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width="32" height="32" rx="6" fill="#14183a" stroke="#8b6cff" />
      <text
        x={x + 16}
        y={y + 21}
        textAnchor="middle"
        fill="#f1f3ff"
        fontSize="14"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="700"
      >
        {label}
      </text>
    </g>
  );
}

function Meter({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="28" height="28" rx="6" fill="#14183a" stroke="#5ee6ff" />
      <path d="M6 20 A10 10 0 0 1 22 20" transform={`translate(${x} ${y})`} fill="none" stroke="#5ee6ff" />
      <line x1={x + 14} y1={y + 18} x2={x + 20} y2={y + 10} stroke="#5ee6ff" />
    </g>
  );
}
