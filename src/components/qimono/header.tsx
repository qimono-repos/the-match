export function AppHeader() {
  return (
    <header className="flex items-center justify-between gap-3 px-1">
      <div className="flex items-center gap-2.5">
        <span
          className="grid size-8 place-items-center rounded-[10px] bg-primary font-display text-sm font-bold text-bg"
          aria-hidden="true"
        >
          Q
        </span>
        <span className="font-display text-lg font-bold tracking-tight">Qimono</span>
      </div>
      <p className="text-right font-display text-sm font-semibold tracking-tight text-fg">
        The-Match
      </p>
    </header>
  );
}
