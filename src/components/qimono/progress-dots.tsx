import { cn } from "@/lib/utils";
import { INPUT_COUNT } from "@/lib/qimono";

export function ProgressDots({
  current,
  complete = false,
}: {
  current: number;
  complete?: boolean;
}) {
  return (
    <div className="relative mx-auto flex w-40 items-center justify-between" aria-hidden="true">
      <span
        className={cn(
          "absolute top-1/2 right-1 left-1 h-px -translate-y-1/2",
          complete ? "bg-primary" : "bg-border",
        )}
      />
      {Array.from({ length: INPUT_COUNT }, (_, i) => {
        const filled = complete || i <= current;
        return (
          <span
            key={i}
            className={cn(
              "relative z-10 size-2.5 rounded-full border transition-[background-color,border-color,box-shadow,transform] duration-200",
              filled
                ? "border-primary bg-primary shadow-[0_0_10px_color-mix(in_oklab,var(--color-primary)_70%,transparent)]"
                : "border-border bg-bg-elevated",
            )}
          />
        );
      })}
    </div>
  );
}
