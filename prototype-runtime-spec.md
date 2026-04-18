# Prototype Runtime Spec

## Overview

This document specifies the architecture, file structure, and implementation requirements for a multi-designer prototype runtime. The system allows multiple designers to work simultaneously on a large, feature-rich application prototype using real representative data, persona switching, data state simulation, a real LLM endpoint with assembled context, distributed scenario authoring, and shareable URLs for every prototype control state.

Human bottlenecks – a designated maintainer, a slot approver, a scenario coordinator – are explicitly designed out of the system. Claude Code and GitHub Actions perform all coordination, compilation, and conflict detection automatically. The only human intervention the system requires is resolution of genuine contested design territory, which it flags explicitly and time-boxes.

This document serves two purposes: a human-readable design reference and a Claude Code operating manual. Claude Code reads this file in full before generating any code in this project.

-----

## Goals

- Multiple designers can build features in isolation without touching each other's code
- Features can span multiple surfaces of the app via a slot and manifest system
- Features can contribute steps to shared scenarios without a human coordinator
- Slot declarations are self-service with automated conflict detection
- Registry compilation, scenario assembly, and slot registration are fully automated via GitHub Actions
- The prototype supports three distinct user personas with different data profiles and feature access
- Data can be shown in three semantic states: empty, growing, mature
- A real LLM (Anthropic API) powers AI surfaces, with system prompts assembled at call time from persona, data state, scenario step, and surface context
- Conversation history persists in session storage and survives route changes within a session
- Scenario-accumulated data injections persist across steps within a session
- A scenario controller navigates the prototype step-by-step, injecting data and prompt context dynamically
- Specific scenario moments can use canned LLM responses to guarantee narrative precision during demos
- Every prototype control state is encoded in the URL and is fully shareable
- A design mode overlay lets new designers discover slot names, extension points, and active LLM prompt context visually

-----

## Tech Stack

| Layer         | Tool                                     | Rationale                                                                    |
|---------------|------------------------------------------|------------------------------------------------------------------------------|
| Framework     | React 18 + Vite                          | Fast dev loop, flat dist output, Claude Code writes this well                |
| Routing       | React Router v6                          | Real URL routing, nested routes, `useSearchParams`                           |
| Global state  | Zustand                                  | Minimal boilerplate, easy to extend                                          |
| Styling       | CSS Modules + CSS custom properties      | No runtime overhead, scoped by default                                       |
| Data          | Static JSON files                        | No backend required, flat file deployment                                    |
| LLM           | Anthropic API (claude-sonnet-4-20250514) | Real model, context assembled at call time                                   |
| Session state | Session storage                          | Conversation history and scenario accumulation, clears on tab close          |
| Type safety   | TypeScript (loose mode)                  | Prevents data shape mismatches without heavy ceremony                        |
| CI/CD         | GitHub Actions                           | Automated registry compilation, validation, scenario assembly, Claude review |

No persistent backend. No database. No authentication. No designated human maintainer.

-----

## Storage Architecture

| What                                 | Where                 | Lifetime             | Rationale                                       |
|--------------------------------------|-----------------------|----------------------|-------------------------------------------------|
| Prototype control state              | URL params            | Permanent, shareable | Reproducible states across sessions and people  |
| LLM conversation history             | Session storage       | Tab session          | Too long for a URL, should clear on tab close   |
| Scenario-accumulated data injections | Session storage       | Tab session          | Builds across steps, must survive route changes |
| Ephemeral UI state                   | React state           | Route lifetime       | Does not survive navigation intentionally       |
| LLM prompt templates                 | Static markdown files | Build time           | Authored by designers, assembled at call time   |
| LLM response cache                   | Session storage       | Tab session          | Determinism and token cost control              |

Session storage scope: a shared URL restores persona, scenario step, data state, and feature set. It does not restore conversation history. That is the correct tradeoff.

### Session Storage Key Schema

```
prototype:conversation:[conversationId]
prototype:scenario-data:[scenarioId]
prototype:llm-cache:[promptHash:messageHash]
```

-----

## URL Schema

```
/[route]?persona=[id]&dataState=[empty|growing|mature]&features=[id,id]&scenario=[id]&step=[n]&designMode=[0|1]
```

| Param        | Values                           | Default             | Description           |
|--------------|----------------------------------|---------------------|-----------------------|
| `persona`    | `admin`, `power-user`, `new-rep` | `admin`             | Active persona        |
| `dataState`  | `empty`, `growing`, `mature`     | `mature`            | Active data state     |
| `features`   | Comma-separated IDs              | All stable features | Active feature set    |
| `scenario`   | Scenario ID                      | none                | Active scenario       |
| `step`       | Integer                          | `0`                 | Current scenario step |
| `designMode` | `0`, `1`                         | `0`                 | Design mode overlay   |

The share button copies `window.location.href`. The link reproduces control state, not conversation history.

-----

## Distributed Scenario Authoring

Scenarios are composed from a skeleton manifest owned by the app and step files owned by individual features. No single person authors the full scenario.

See PROTOTYPE.md for full file format reference.

-----

## Branch Strategy

```
main                              ← stable prototype, always runnable
├── feature/ai-recommendations
├── feature/email-intelligence
└── feature/deal-forecasting
```

Each feature lives on its own branch. Designers work entirely within their feature folder.

-----

## Known Constraints and Design Decisions

- **No persistent backend.** Simulated async behavior uses `setTimeout` inside hooks.
- **LLM calls cost tokens.** The response cache mitigates this. Canned responses eliminate API calls for high-frequency demo moments. Cache entries expire after 30 minutes.
- **Compiled files are generated.** Do not edit `/src/scenarios/compiled/` or `features.registry.json` directly. They are overwritten on every merge.
- **Slot render order** follows the order features appear in `features.registry.json`, which reflects the order they were merged into main. This is deterministic.
- **Scenario step order conflicts** between two features claiming the same order in the same slot are caught by `validate-scenario-steps.ts` before merge.
- **Scenario data does not roll back.** Retreating a step does not undo accumulated injections. This mirrors realistic demo behavior.
- **Conversation history is not shareable.** Shared URLs restore control state only.
- **Design territory disputes are time-boxed to 48 hours.** The PR author's approach is accepted by default if no resolution is reached.
- **The `compile-on-merge` workflow skips automated commits** using the `[automated]` message tag to prevent infinite workflow loops.
- **URL length with many features.** If the feature list regularly exceeds ten items, a named preset system is a reasonable future enhancement.
