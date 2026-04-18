import { join } from 'node:path';
import { loadAllManifests, REGISTRY_DIR, writeJSON } from './_util';

function main() {
  const manifests = loadAllManifests();
  const registry = {
    generatedAt: new Date().toISOString(),
    features: manifests.map(({ manifest }) => manifest),
  };
  writeJSON(join(REGISTRY_DIR, 'features.registry.json'), registry);
  console.log(`Synced ${manifests.length} feature manifest(s).`);
}

main();
