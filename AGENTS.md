# AGENTS.md: The-Match

The-Match is a web game about the Deutsch-Jozsa algorithm: swipe four binary
inputs to define a function f(x), and the app says whether it is constant or
balanced. In v1.0.0 the quantum backend is **simulated**: a 3-second wait, and
rounds alternate between the two answers. Never describe it as running on real
IBM hardware until that is wired in.

- TypeScript, Vite. UI in `src/components/qimono/`, server code in `server/`, database in `migrations/`.
- Scripts: `npm run dev`, `npm run build`, `npm run typecheck`.

## Qimono (TM) rules

This repository follows [FUNDAMENTO](https://github.com/qimono-repos/fundamento),
the policies of Qimono (TM). Read its `AGENTS.md` first.
If the human says "TS" or "troubleshooting", follow policy P10 at once.
Project knowledge: [wiki/index.md](wiki/index.md).
