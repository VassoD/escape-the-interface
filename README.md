# Escape the interface

Seven interfaces that do not want you to leave. A browser puzzle game where every level is a real UI anti-pattern, and the way out is the thing a careful frontend would have done right.

| Level | The anti-pattern | The way out |
| --- | --- | --- |
| The locked door | A disabled button that never says why | Read the terms to the bottom |
| The stepper that doesn’t know where it is | The last step clipped by `overflow` | Scroll the step rail sideways, or Tab to it |
| The cookie wall | Consent toggles that switch themselves back on | Turn things off in the right order |
| The fine print | Text the same colour as its background | Select it |
| Are you sure? | Closing a dialog opens two more | Press Escape |
| The endless feed | Infinite scroll that hides the footer | The skip link |
| 99% | A progress bar that only moves when you are not looking | Switch tabs (Page Visibility API) |

Each solved level ends on a one-line lesson. Progress, best times, hints and fails are saved in `localStorage`.

## Run it

Requires Node 22 or later.

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # Vitest + Testing Library
npm run typecheck
npm run build
```

## How it is built

- Vite, React 19, TypeScript in strict mode. No UI library, no game engine: every level is plain DOM and CSS.
- `src/levels/<level>/` holds one level: the component, its styles, its tests and a `definition.ts` with title, goal, hints and lesson. `src/levels/registry.ts` sets the order.
- A level receives two callbacks, `onSolve` and `onFail(message)`. `LevelScreen` owns timing, hints, fails, and remounts the level on a fail.
- `src/game/storage.ts` validates whatever it reads back from `localStorage`, so stale or edited data cannot break the game.

## Adding a level

1. Create `src/levels/<id>/` with a component taking `LevelProps`, and a `definition.ts`.
2. Add the id to `LEVEL_IDS` in `src/game/types.ts` and the definition to `src/levels/registry.ts`.
3. Write a test for the way to solve it and the way to fail it.
