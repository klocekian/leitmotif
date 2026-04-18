import {
  listFeatureFolders,
  listScenarioManifests,
  listScenarioStepFiles,
  readValidationReport,
  writeValidationReport,
} from './_util';

const VALID_PERSONAS = new Set(['admin', 'power-user', 'new-rep']);
const VALID_DATA_STATES = new Set(['empty', 'growing', 'mature']);

function main() {
  const errors: string[] = [];
  const warnings: string[] = [];

  const scenarios = new Map(listScenarioManifests().map((s) => [s.id, s.manifest]));
  const perSlotOrder = new Map<string, { feature: string; order: number }[]>();

  for (const fid of listFeatureFolders()) {
    for (const { path, step: entry } of listScenarioStepFiles(fid)) {
      const ctx = `${path}:`;

      if (entry.featureId !== fid) {
        errors.push(`${ctx} featureId '${entry.featureId}' does not match folder name '${fid}'`);
      }
      const scenario = scenarios.get(entry.scenario);
      if (!scenario) {
        errors.push(`${ctx} unknown scenario '${entry.scenario}'`);
        continue;
      }
      const slots: Array<{ id: string }> = scenario.featureStepSlots ?? [];
      if (!slots.find((s) => s.id === entry.slot)) {
        errors.push(`${ctx} scenario '${entry.scenario}' has no featureStepSlot '${entry.slot}'`);
        continue;
      }

      const step = entry.step ?? {};
      if (!step.route) errors.push(`${ctx} step.route is required`);
      if (step.persona && !VALID_PERSONAS.has(step.persona)) {
        errors.push(`${ctx} invalid persona '${step.persona}'`);
      }
      if (step.dataState && !VALID_DATA_STATES.has(step.dataState)) {
        errors.push(`${ctx} invalid dataState '${step.dataState}'`);
      }
      if (!step.annotation) errors.push(`${ctx} step.annotation is required`);

      const key = `${entry.scenario}::${entry.slot}::${entry.order}`;
      const bucket = perSlotOrder.get(key) ?? [];
      bucket.push({ feature: fid, order: entry.order });
      perSlotOrder.set(key, bucket);
    }
  }

  for (const [key, entries] of perSlotOrder) {
    if (entries.length > 1) {
      const owners = entries.map((e) => e.feature).join(', ');
      errors.push(`Scenario step order collision at ${key} between: ${owners}`);
    }
  }

  const existing = readValidationReport();
  writeValidationReport(existing, { status: 'passed', errors, warnings });
  if (errors.length) {
    console.error(`validate-scenario-steps: ${errors.length} error(s)`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`validate-scenario-steps: ok`);
}

main();
