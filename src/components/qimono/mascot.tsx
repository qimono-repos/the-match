import { cn } from "@/lib/utils";
import type { MascotPose } from "@/lib/qimono";

const SRC: Record<MascotPose, string> = {
  think: "/mascot/think.jpg",
  meditate: "/mascot/meditate.jpg",
  cheer: "/mascot/cheer.jpg",
};

const ALT: Record<MascotPose, string> = {
  think: "Qimono monkey astronaut thinking about the next input",
  meditate: "Qimono monkey astronaut meditating while the circuit runs",
  cheer: "Qimono monkey astronaut celebrating the match",
};

export function Mascot({
  pose,
  className,
  cut = "mascot-cut",
}: {
  pose: MascotPose;
  className?: string;
  cut?: "mascot-cut" | "mascot-cut-tight" | "";
}) {
  return (
    <img
      src={SRC[pose]}
      alt={ALT[pose]}
      draggable={false}
      className={cn("pointer-events-none select-none object-contain", cut, className)}
    />
  );
}