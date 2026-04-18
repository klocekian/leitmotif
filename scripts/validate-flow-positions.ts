import { join } from 'node:path';
import {
  loadAllManifests,
  readJSON,
  readValidationReport,
  REGISTRY_DIR,
  writeValidationReport,
} from './_util';

function main() {
  const errors: string[] = [];
  const warnings: string[] = [];

  const flowsReg = readJSON<{ flows: { id: string; positions: string[] }[] }>(
    join(REGISTRY_DIR, 'flows.registry.json')
  );
  const flowsById = new Map(flowsReg.flows.map((f) => [f.id, f]));

  // Collect all flow injections across all active manifests to detect collisions.
  const perPosition = new Map<string, { manifestId: string; stepId?: string }[]>();

  for (const { manifest, path } of loadAllManifests()) {
    if (manifest.status !== 'active') continue;
    const injections = manifest.contributions?.flows ?? [];
    for (const inj of injections) {
      const flow = flowsById.get(inj.flow);
      if (!flow) {
        errors.push(`${path}: unknown flow '${inj.flow}'`);
        continue;
      }
      if (!flow.positions.includes(inj.position)) {
        errors.push(
          `${path}: flow '${inj.flow}' has no position '${inj.position}'. Valid: ${flow.positions.join(', ')}`
        );
        continue;
      }
      const key = `${inj.flow}::${inj.position}`;
      const bucket = perPosition.get(key) ?? [];
      bucket.push({ manifestId: manifest.id, stepId: inj.step?.id });
      perPosition.set(key, bucket);
    }
  }

  for (const [key, entries] of perPosition) {
    if (entries.length > 1) {
      const owners = entries.map((e) => e.manifestId).join(', ');
      errors.push(`Flow position '${key}' claimed by multiple active features: ${owners}`);
    }
  }

  const existing = readValidationReport();
  writeValidationReport(existing, { status: 'passed', errors, warnings });
  if (errors.length) {
    console.error(`validate-flow-positions: ${errors.length} error(s)`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`validate-flow-positions: ok`);
}

main();
