import { join } from 'node:path';
import {
  loadAllManifests,
  readJSON,
  readValidationReport,
  REGISTRY_DIR,
  slotIdFormat,
  writeValidationReport,
} from './_util';

function main() {
  const errors: string[] = [];
  const warnings: string[] = [];

  const reg = readJSON<{ slots: any[] }>(join(REGISTRY_DIR, 'slots.registry.json'));
  const existingById = new Map(reg.slots.map((s) => [s.id, s]));

  const manifests = loadAllManifests();

  // Collect requests grouped by id to detect cross-feature collisions.
  const requestedById = new Map<string, { manifestId: string; slot: any }[]>();

  for (const { manifest, path } of manifests) {
    const requested = manifest.requestedSlots ?? [];
    for (const slot of requested) {
      if (!slot.id || !slotIdFormat(slot.id)) {
        errors.push(
          `${path}: requested slot id '${slot.id}' must be 'surface:descriptor' in kebab-case`
        );
        continue;
      }
      for (const field of ['surface', 'description', 'accepts']) {
        if (!slot[field]) {
          errors.push(`${path}: requested slot '${slot.id}' missing '${field}'`);
        }
      }
      if (!Object.prototype.hasOwnProperty.call(slot, 'maxContributors')) {
        errors.push(`${path}: requested slot '${slot.id}' missing 'maxContributors' (use null for unlimited)`);
      }

      const existing = existingById.get(slot.id);
      if (existing) {
        // Conflict only if the existing slot has a materially different definition.
        const differs =
          existing.surface !== slot.surface ||
          existing.accepts !== slot.accepts ||
          existing.description !== slot.description;
        if (differs) {
          errors.push(
            `${path}: requested slot '${slot.id}' conflicts with existing definition in slots.registry.json`
          );
        }
      }

      const bucket = requestedById.get(slot.id) ?? [];
      bucket.push({ manifestId: manifest.id, slot });
      requestedById.set(slot.id, bucket);
    }
  }

  // Same slot id requested by multiple features in this diff with different definitions.
  for (const [slotId, entries] of requestedById) {
    if (entries.length < 2) continue;
    const [first, ...rest] = entries;
    for (const other of rest) {
      const differs =
        first.slot.surface !== other.slot.surface ||
        first.slot.accepts !== other.slot.accepts ||
        first.slot.description !== other.slot.description;
      if (differs) {
        errors.push(
          `Slot '${slotId}' requested by both '${first.manifestId}' and '${other.manifestId}' with conflicting definitions`
        );
      }
    }
  }

  const existing = readValidationReport();
  writeValidationReport(existing, { status: 'passed', errors, warnings });
  if (errors.length) {
    console.error(`validate-slots: ${errors.length} error(s)`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`validate-slots: ok`);
}

main();
