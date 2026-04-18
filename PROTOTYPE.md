# PROTOTYPE.md — Claude Code Operating Manual

Read this document in full before writing any code in this project.

## What this project is

A multi-designer prototype runtime for a CRM-like application. Features are isolated
in their own folders and contribute to the app via a manifest-based slot system.
A real LLM (Anthropic API) powers AI surfaces. GitHub Actions automate all registry
compilation, scenario assembly, and conflict detection. There is no human maintainer.

## Core rules

1. Never modify files outside /src/features/[feature-id]/ unless explicitly asked to
   modify a shell component, runtime hook, registry file, prompt file, or script.
2. Never modify slots.registry.json, flows.registry.json, or features.registry.json
   directly. These are generated files. Declare slots in manifest requestedSlots.
3. Never modify /src/scenarios/compiled/. These are generated. Edit scenario step
   files in /src/features/[feature-id]/scenario-steps/ instead.
4. Never import data directly in a component. Always use the useData() hook.
5. Never read URL params directly. Always use usePrototypeState() or derived hooks.
6. Never call the Anthropic API directly from a component. Always use useMockLLM().
7. Never read or write session storage directly. Use /src/llm/sessionStorage.ts.
8. Never hardcode route paths. Use constants from /src/routes.ts.
9. Keep components thin. Business logic belongs in hooks.
10. Every slot must exist in slots.registry.json before it can be contributed to.
    If the slot does not exist, add it to manifest.json under requestedSlots.

## Files to read before generating code

- /src/registry/slots.registry.json       ← available slots
- /src/registry/flows.registry.json       ← available flows and injection positions
- /src/registry/features.registry.json    ← registered features (generated, read only)
- /src/runtime/usePrototypeState.ts       ← URL codec API
- /src/runtime/useData.ts                 ← data hook API
- /src/runtime/usePersona.ts              ← persona hook API
- /src/runtime/useFeatures.ts             ← features hook API
- /src/llm/useMockLLM.ts                  ← LLM hook API
- /src/llm/assemblePrompt.ts              ← prompt assembly API

## Adding a feature

1. Confirm the feature ID is not in features.registry.json.
2. Create /src/features/[id]/manifest.json using the schema below.
3. Create components in /src/features/[id]/components/.
4. Register slot contributions in the manifest.
5. If a needed slot does not exist, add it to requestedSlots in the manifest.
6. If the feature needs a flow injection, check flows.registry.json for valid positions.
7. If the feature contributes prompt context, create files in /src/features/[id]/injections/.
8. If the feature has a scenario step, create /src/features/[id]/scenario-steps/[scenario-id].step.json.

## Scenario step files

A scenario step file structure:
```
{
  "featureId": string,           // must match the feature folder name
  "scenario": string,            // must match a scenario ID in /src/scenarios/
  "slot": string,                // must match a featureStepSlot ID in that scenario
  "order": number,               // position within the slot, unique per slot
  "step": {
    "route": string,
    "persona": string,           // optional, inherits from prior step if omitted
    "dataState": string,         // optional, inherits from prior step if omitted
    "inject": {},                // optional, entity -> override filename
    "promptInjection": string,   // optional, filename in /injections/
    "cannedResponse": {},        // optional, trigger + response string
    "annotation": string         // required, narrative intent of this step
  }
}
```

## LLM usage

Components call useMockLLM() with a stable conversationId and surface string.
The hook handles prompt assembly, caching, canned responses, and session storage.
To add prompt context for a scenario step, create a markdown file in
/src/features/[id]/injections/ and reference it in the step file's promptInjection field.
Never call the Anthropic API directly.

## Manifest schema

```
{
  "id": string,
  "label": string,
  "owner": string,
  "status": "draft" | "active",
  "personas": string[] | null,
  "dataStates": string[] | null,
  "requestedSlots": [
    {
      "id": string,            // surface:descriptor, kebab-case
      "surface": string,
      "location": string,
      "description": string,
      "accepts": string,
      "maxContributors": number | null
    }
  ],
  "contributions": {
    "slots": [{ "slot": string, "component": string }],
    "flows": [{
      "flow": string,
      "position": string,
      "step": { "id": string, "component": string, "label": string }
    }],
    "actions": [{ "surface": string, "label": string, "component": string }]
  }
}
```

## Data volumes by state

- empty: 1-3 records, sparse fields
- growing: 15-40 records, moderate field completion
- mature: 50+ records, rich completion, realistic variation
