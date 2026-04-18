# Adding a Feature to the Prototype

## Step 1: Discover extension points

Run the prototype:

    npm run dev

Navigate to the surface your feature touches.
Enable Design Mode in the control bar.
Click any labeled slot to see its ID, description, and current contributors.
Note the IDs you want to contribute to.

If your feature involves the AI assistant, the Design Mode LLM inspector shows
the assembled system prompt for the current prototype state.

## Step 2: Scaffold your feature folder

    npm run scaffold-feature

Provide: feature ID (kebab-case), label, your name, and status (draft or active).
This creates `/src/features/[your-feature-id]/` with starter files.

## Step 3: Work with Claude Code

Open Claude Code and say:

    "I'm building a feature called [your-feature-id].
    I want to contribute to [slot-id].
    Read PROTOTYPE.md first, then scaffold my components and update my manifest."

Claude Code reads the operating manual, understands the slot system, and generates
correct structure without touching any other feature's files.

## Step 4: Declare any new slots you need

If the slot you need does not exist in `slots.registry.json`, add it to your manifest
under `requestedSlots`. The automation adds it to the registry when your PR merges.
Do not edit `slots.registry.json` directly.

## Step 5: Contribute to a scenario

If your feature has a demo moment worth including in a shared scenario:

1. Find the scenario manifest in `/src/scenarios/`
2. Look for a `featureStepSlot` that fits your moment
3. Create `/src/features/[your-feature-id]/scenario-steps/[scenario-id].step.json`
4. Describe the step, choose an order, and add a `promptInjection` or `cannedResponse`
   if your step involves the AI assistant

## Step 6: Open a PR

Push your feature branch and open a PR to main. The validation workflow runs
automatically and posts a summary. Claude posts a review comment. Address any
issues Claude flags, then push again.

## Contribution tiers

- Does your feature own a full page or panel? Use `<FeatureGate>`
- Does it add to an existing surface? Use a slot
- Does it add a step to a flow? Use flow injection (check `flows.registry.json` first)
- Does it change how existing UI behaves? Talk to the app author — the host hook
  needs to be built with the contribution pattern before you can extend it
