# Review Rules

## A valid feature PR

- Modifies only files within /src/features/[feature-id]/
- May declare new slots via requestedSlots in manifest.json
- May include scenario step files in /scenario-steps/
- Does not modify slots.registry.json, flows.registry.json,
  or features.registry.json directly (these are generated)
- Does not modify shared data files without explicit written justification
  in the PR description
- Does not modify scenario manifest files (the skeletons in /src/scenarios/)
  unless the PR description explains why a new skeleton step or slot is needed

## A valid slot request

- Has a unique ID not present in slots.registry.json
- Uses the format surface-name:descriptor in kebab-case
- Has a description that clearly distinguishes it from all existing slots
- Specifies accepts and maxContributors
- The surface it targets is a real surface with a declared route

## A valid scenario step contribution

- References a scenario ID that exists in /src/scenarios/
- References a featureStepSlot ID that exists in that scenario manifest
- Has a valid route, persona, and dataState
- The annotation clearly describes the demo narrative intent of the step
- The order value does not conflict with another feature's step in the same slot

## Flag as a design territory dispute if

- Two features are claiming semantic ownership of the same UI area
  in a way that cannot be resolved by renaming or slot separation
- A feature is requesting more than three new slots in a single PR
  without a clear explanation of why each is distinct
- A scenario step contradicts the established narrative of the base scenario
  in a way that would confuse a reviewer watching the demo

## Design territory dispute resolution

Post a comment with the `needs-design-decision` label.
The dispute is time-boxed to 48 hours from the label being applied.
If no objection is filed within 48 hours, the PR author's approach is accepted by default.
Document the decision in the PR before merging.

## Tone for review comments

Be specific and directive. Name the files and fields to change.
Provide copyable code blocks for every suggested fix.
Do not block on style preferences -- only block on schema violations,
registry conflicts, and genuine territory disputes.
