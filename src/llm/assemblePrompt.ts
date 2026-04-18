import type { Persona } from '../runtime/usePersona';
import type { DataStateId } from '../runtime/usePrototypeState';
import type { ScenarioStep } from '../runtime/useScenario';

import systemBase from './prompts/system.base.md?raw';
import personaAdmin from './prompts/persona-admin.md?raw';
import personaPower from './prompts/persona-power-user.md?raw';
import personaNewRep from './prompts/persona-new-rep.md?raw';
import dataEmpty from './prompts/datastate-empty.md?raw';
import dataGrowing from './prompts/datastate-growing.md?raw';
import dataMature from './prompts/datastate-mature.md?raw';

const PERSONA_PROMPTS: Record<string, string> = {
  admin: personaAdmin,
  'power-user': personaPower,
  'new-rep': personaNewRep,
};

const DATA_STATE_PROMPTS: Record<string, string> = {
  empty: dataEmpty,
  growing: dataGrowing,
  mature: dataMature,
};

const appInjections = import.meta.glob('./prompts/injections/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const featureInjections = import.meta.glob('../features/*/injections/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

function findInjectionByName(name: string): string | null {
  // Search app-level injections first, then feature-level injections.
  for (const [path, content] of Object.entries(appInjections)) {
    if (path.endsWith(`/${name}`)) return content;
  }
  for (const [path, content] of Object.entries(featureInjections)) {
    if (path.endsWith(`/${name}`)) return content;
  }
  return null;
}

function summarizeData(snapshot: Record<string, unknown>): string {
  const parts: string[] = [];
  for (const [entity, value] of Object.entries(snapshot)) {
    if (value && typeof value === 'object' && 'totalCount' in (value as any)) {
      const v = value as any;
      parts.push(`${entity}: ${v.totalCount} total (items sample size ${v.items?.length ?? 0})`);
    } else if (value && typeof value === 'object' && Array.isArray((value as any).items)) {
      parts.push(`${entity}: ${(value as any).items.length}`);
    }
  }
  return parts.length ? parts.join('\n') : '(no entity snapshots available)';
}

export interface AssembleContext {
  persona: Persona;
  dataState: DataStateId;
  dataSnapshot: Record<string, unknown>;
  scenarioStep: ScenarioStep | null;
  surface: string;
}

export function assemblePrompt(ctx: AssembleContext): string {
  const blocks: string[] = [];
  blocks.push(systemBase);

  const personaPrompt = (PERSONA_PROMPTS[ctx.persona.id] ?? PERSONA_PROMPTS.admin).replace(
    '{{DATA_SNAPSHOT}}',
    summarizeData(ctx.dataSnapshot)
  );
  blocks.push(personaPrompt);

  blocks.push(DATA_STATE_PROMPTS[ctx.dataState] ?? DATA_STATE_PROMPTS.mature);

  if (ctx.scenarioStep?.promptInjection) {
    const inj = findInjectionByName(ctx.scenarioStep.promptInjection);
    if (inj) blocks.push(inj);
  }

  blocks.push(`# Surface context\n\nActive surface: ${ctx.surface}`);
  return blocks.join('\n\n---\n\n');
}
