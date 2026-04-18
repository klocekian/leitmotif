import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { FEATURES_DIR } from './_util';

async function prompt(q: string, fallback = ''): Promise<string> {
  const rl = createInterface({ input: stdin, output: stdout });
  const ans = (await rl.question(`${q}${fallback ? ` (${fallback})` : ''}: `)).trim();
  rl.close();
  return ans || fallback;
}

async function main() {
  const id = await prompt('Feature id (kebab-case)');
  if (!/^[a-z][a-z0-9-]*$/.test(id)) {
    console.error('Invalid feature id. Use kebab-case.');
    process.exit(1);
  }
  const label = await prompt('Label', id);
  const owner = await prompt('Owner (your name)');
  const status = await prompt('Status (draft|active)', 'draft');

  const dir = join(FEATURES_DIR, id);
  if (existsSync(dir)) {
    console.error(`Folder already exists: ${dir}`);
    process.exit(1);
  }
  mkdirSync(join(dir, 'components'), { recursive: true });
  mkdirSync(join(dir, 'injections'), { recursive: true });
  mkdirSync(join(dir, 'scenario-steps'), { recursive: true });

  const manifest = {
    id,
    label,
    owner,
    status,
    personas: null,
    dataStates: null,
    requestedSlots: [],
    contributions: { slots: [], flows: [], actions: [] },
  };
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

  const readme = `# ${label}\n\nOwner: ${owner}\nStatus: ${status}\n\nDescribe what this feature does and which slots/flows it contributes to.\n`;
  writeFileSync(join(dir, 'README.md'), readme);

  console.log(`Scaffolded /src/features/${id}/`);
}

main();
