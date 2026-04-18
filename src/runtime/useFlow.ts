import { useMemo } from 'react';
import flowsRegistry from '../registry/flows.registry.json';
import { useFeatures } from './useFeatures';

export interface FlowStep {
  id: string;
  label: string;
  component?: string;
}

export interface FlowDef {
  id: string;
  label: string;
  positions: string[];
  steps: FlowStep[];
}

export function useFlow(flowId: string) {
  const { activeFeatures } = useFeatures();
  const flow = (flowsRegistry.flows as FlowDef[]).find((f) => f.id === flowId);

  const steps = useMemo<FlowStep[]>(() => {
    if (!flow) return [];
    const base = [...flow.steps];
    // Injections: position format "after:<stepId>" or "before:<stepId>"
    const injections: Array<{ position: string; step: FlowStep }> = [];
    for (const feat of activeFeatures) {
      for (const inj of feat.contributions?.flows ?? []) {
        if (inj.flow !== flowId) continue;
        injections.push({ position: inj.position, step: inj.step as FlowStep });
      }
    }
    for (const inj of injections) {
      const [dir, anchor] = inj.position.split(':');
      const idx = base.findIndex((s) => s.id === anchor);
      if (idx === -1) continue;
      const insertAt = dir === 'before' ? idx : idx + 1;
      base.splice(insertAt, 0, inj.step);
    }
    return base;
  }, [flow, activeFeatures, flowId]);

  return { flow, steps };
}
