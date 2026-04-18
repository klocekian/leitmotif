import { existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  FEATURES_DIR,
  loadAllManifests,
  readJSON,
  readValidationReport,
  REGISTRY_DIR,
  writeValidationReport,
} from './_util';

function main() {
  const errors: string[] = [];
  const warnings: string[] = [];

  const slotsReg = readJSON<{ slots: { id: string }[] }>(
    join(REGISTRY_DIR, 'slots.registry.json')
  );
  const flowsReg = readJSON<{ flows: { id: string; positions: string[] }[] }>(
    join(REGISTRY_DIR, 'flows.registry.json')
  );
  const knownSlotIds = new Set(slotsReg.slots.map((s) => s.id));
  const flowsById = new Map(flowsReg.flows.map((f) => [f.id, f]));

  const manifests = loadAllManifests();
  for (const { id, path, manifest } of manifests) {
    // Required fields
    for (const field of ['id', 'label', 'owner', 'status']) {
      if (manifest[field] == null || manifest[field] === '') {
        errors.push(`${path}: missing required field '${field}'`);
      }
    }
    if (manifest.id !== id) {
      errors.push(`${path}: manifest id '${manifest.id}' does not match folder name '${id}'`);
    }
    if (manifest.status && !['draft', 'active'].includes(manifest.status)) {
      errors.push(`${path}: status must be 'draft' or 'active'`);
    }

    // Requested-slot definitions will be validated more strictly by validate-slots.ts.

    // Contributions
    const contribs = manifest.contributions ?? {};
    const slotContribs = contribs.slots ?? [];
    const ownRequestedIds = new Set((manifest.requestedSlots ?? []).map((s: any) => s.id));
    for (const c of slotContribs) {
      if (!c.slot || !c.component) {
        errors.push(`${path}: slot contribution must have 'slot' and 'component'`);
        continue;
      }
      if (!knownSlotIds.has(c.slot) && !ownRequestedIds.has(c.slot)) {
        errors.push(
          `${path}: slot contribution references unknown slot '${c.slot}' (not in slots.registry.json and not declared in requestedSlots)`
        );
      }
      const componentPath = join(FEATURES_DIR, id, 'components', `${c.component}.tsx`);
      if (!existsSync(componentPath)) {
        warnings.push(`${path}: component '${c.component}' not found at ${componentPath}`);
      }
    }

    for (const f of contribs.flows ?? []) {
      const flow = flowsById.get(f.flow);
      if (!flow) {
        errors.push(`${path}: unknown flow '${f.flow}'`);
        continue;
      }
      if (!flow.positions.includes(f.position)) {
        errors.push(
          `${path}: flow '${f.flow}' has no position '${f.position}'. Valid positions: ${flow.positions.join(', ')}`
        );
      }
    }
  }

  const existing = readValidationReport();
  writeValidationReport(existing, { status: 'passed', errors, warnings });
  if (errors.length) {
    console.error(`validate-manifests: ${errors.length} error(s)`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`validate-manifests: ${manifests.length} manifest(s) ok`);
}

main();
