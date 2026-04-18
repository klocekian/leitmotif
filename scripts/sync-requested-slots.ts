import { join } from 'node:path';
import { loadAllManifests, REGISTRY_DIR, readJSON, writeJSON } from './_util';

interface SlotEntry {
  id: string;
  surface: string;
  location: string;
  description: string;
  accepts: string;
  maxContributors: number | null;
  declaredBy?: string;
}

function main() {
  const registryPath = join(REGISTRY_DIR, 'slots.registry.json');
  const existing = readJSON<{ slots: SlotEntry[] }>(registryPath);
  const bySlotId = new Map<string, SlotEntry>(existing.slots.map((s) => [s.id, s]));

  const manifests = loadAllManifests();
  let added = 0;

  for (const { manifest } of manifests) {
    const requested: SlotEntry[] = manifest.requestedSlots ?? [];
    for (const slot of requested) {
      if (!bySlotId.has(slot.id)) {
        bySlotId.set(slot.id, { ...slot, declaredBy: manifest.id });
        added++;
      }
    }
  }

  const next = {
    generatedAt: new Date().toISOString(),
    slots: Array.from(bySlotId.values()),
  };
  writeJSON(registryPath, next);
  console.log(`Slot registry: ${next.slots.length} total, ${added} added.`);
}

main();
