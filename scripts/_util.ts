import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export const REPO_ROOT = resolve(__dirname, '..');
export const FEATURES_DIR = join(REPO_ROOT, 'src', 'features');
export const REGISTRY_DIR = join(REPO_ROOT, 'src', 'registry');
export const SCENARIOS_DIR = join(REPO_ROOT, 'src', 'scenarios');
export const COMPILED_SCENARIOS_DIR = join(SCENARIOS_DIR, 'compiled');

export function readJSON<T = any>(path: string): T {
  return JSON.parse(readFileSync(path, 'utf8'));
}

export function writeJSON(path: string, data: unknown): void {
  const dir = path.slice(0, path.lastIndexOf('/'));
  if (dir && !existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

export function listFeatureFolders(): string[] {
  if (!existsSync(FEATURES_DIR)) return [];
  return readdirSync(FEATURES_DIR).filter((name) => {
    const full = join(FEATURES_DIR, name);
    return statSync(full).isDirectory() && existsSync(join(full, 'manifest.json'));
  });
}

export function loadAllManifests(): Array<{ id: string; path: string; manifest: any }> {
  return listFeatureFolders().map((id) => {
    const path = join(FEATURES_DIR, id, 'manifest.json');
    return { id, path, manifest: readJSON(path) };
  });
}

export function listScenarioManifests(): Array<{ id: string; path: string; manifest: any }> {
  if (!existsSync(SCENARIOS_DIR)) return [];
  return readdirSync(SCENARIOS_DIR)
    .filter((name) => name.endsWith('.scenario.json'))
    .map((name) => {
      const path = join(SCENARIOS_DIR, name);
      const manifest = readJSON(path);
      return { id: manifest.id, path, manifest };
    });
}

export function listScenarioStepFiles(featureId: string): Array<{ path: string; step: any }> {
  const dir = join(FEATURES_DIR, featureId, 'scenario-steps');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name.endsWith('.step.json'))
    .map((name) => {
      const path = join(dir, name);
      return { path, step: readJSON(path) };
    });
}

export interface ValidationReport {
  status: 'passed' | 'failed';
  errors: string[];
  warnings: string[];
}

export function writeValidationReport(
  existing: ValidationReport | null,
  next: ValidationReport
): ValidationReport {
  const merged: ValidationReport = {
    status: 'passed',
    errors: [...(existing?.errors ?? []), ...next.errors],
    warnings: [...(existing?.warnings ?? []), ...next.warnings],
  };
  merged.status = merged.errors.length ? 'failed' : 'passed';
  writeJSON(join(REPO_ROOT, 'validation-report.json'), merged);
  return merged;
}

export function readValidationReport(): ValidationReport | null {
  const path = join(REPO_ROOT, 'validation-report.json');
  if (!existsSync(path)) return null;
  return readJSON(path);
}

export function kebab(s: string): boolean {
  return /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(s);
}

export function slotIdFormat(s: string): boolean {
  const [surface, desc, ...rest] = s.split(':');
  if (!surface || !desc || rest.length) return false;
  return kebab(surface) && kebab(desc);
}
