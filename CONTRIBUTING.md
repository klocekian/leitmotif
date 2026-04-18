# Contributing

This is a multi-designer prototype runtime. Designers build features in isolation
inside their own folders. Shared infrastructure is managed by automation — there
is no human maintainer.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173 and toggle Design Mode in the control bar to discover
slots, flows, and the LLM inspector.

## Creating a feature

1. Check out a new branch: `git checkout -b feature/my-feature`
2. Scaffold: `npm run scaffold-feature`
3. Edit files inside `/src/features/[your-feature-id]/` only.
4. Push and open a PR.

The validation workflow runs automatically. Claude posts a review comment.
Address any issues Claude flags, then push again.

## Rules of the road

- Never edit files outside your feature folder unless the PR description
  justifies it.
- Never edit `slots.registry.json`, `flows.registry.json`, or
  `features.registry.json` directly — these are generated.
- Never edit `/src/scenarios/compiled/` — these are generated.
- Declare new slots via `requestedSlots` in your `manifest.json`.
- Read `PROTOTYPE.md` before using Claude Code in this repo.

## Design territory disputes

If two features genuinely compete for the same UI area and renaming does not
resolve it, open a Design Territory Dispute issue using the template in
`.github/ISSUE_TEMPLATE/`. Disputes are time-boxed to 48 hours.

## Commands

- `npm run dev` — run the prototype
- `npm run build` — production build
- `npm run scaffold-feature` — create a new feature folder
- `npm run validate` — run all validators locally
- `npm run compile` — run the full registry + scenario compile locally
