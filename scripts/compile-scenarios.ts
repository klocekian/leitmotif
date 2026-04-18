import { join } from 'node:path';
import {
  COMPILED_SCENARIOS_DIR,
  listFeatureFolders,
  listScenarioManifests,
  listScenarioStepFiles,
  writeJSON,
} from './_util';

function main() {
  const scenarios = listScenarioManifests();
  const featureIds = listFeatureFolders();

  for (const { manifest } of scenarios) {
    const scenarioId: string = manifest.id;
    const baseSteps: any[] = Array.isArray(manifest.steps) ? [...manifest.steps] : [];
    const slots: Array<{ id: string; insertAfter?: string }> = manifest.featureStepSlots ?? [];

    // Group feature steps by slot.
    const bySlot = new Map<string, any[]>();
    for (const fid of featureIds) {
      const stepFiles = listScenarioStepFiles(fid);
      for (const { step } of stepFiles) {
        if (step.scenario !== scenarioId) continue;
        if (!bySlot.has(step.slot)) bySlot.set(step.slot, []);
        bySlot.get(step.slot)!.push(step);
      }
    }

    // Sort each slot group by `order`.
    for (const [slotId, group] of bySlot) {
      group.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }

    // Assemble final step list by injecting each slot's group at its insertAfter position.
    const assembled: any[] = [];
    for (const baseStep of baseSteps) {
      assembled.push(baseStep);
      const slotsAtHere = slots.filter((s) => s.insertAfter === baseStep.id);
      for (const slot of slotsAtHere) {
        const group = bySlot.get(slot.id) ?? [];
        for (const entry of group) {
          assembled.push({ ...entry.step, _sourceFeature: entry.featureId, _slot: entry.slot });
        }
      }
    }

    const compiled = {
      id: scenarioId,
      label: manifest.label,
      description: manifest.description,
      generatedAt: new Date().toISOString(),
      steps: assembled,
    };
    const outPath = join(COMPILED_SCENARIOS_DIR, `${scenarioId}.json`);
    writeJSON(outPath, compiled);
    console.log(`Compiled scenario '${scenarioId}' with ${assembled.length} step(s).`);
  }
}

main();
