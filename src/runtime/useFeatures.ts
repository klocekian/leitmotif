import { useMemo } from 'react';
import featuresRegistry from '../registry/features.registry.json';
import { usePrototypeState } from './usePrototypeState';

export interface FeatureManifest {
  id: string;
  label: string;
  owner: string;
  status: 'draft' | 'active';
  personas: string[] | null;
  dataStates: string[] | null;
  requestedSlots?: any[];
  contributions: {
    slots?: Array<{ slot: string; component: string }>;
    flows?: Array<{ flow: string; position: string; step: any }>;
    actions?: Array<{ surface: string; label: string; component: string }>;
  };
}

export interface SlotContribution {
  slot: string;
  component: string;
  feature: FeatureManifest;
}

function defaultActiveFeatures(all: FeatureManifest[]): string[] {
  return all.filter((f) => f.status === 'active').map((f) => f.id);
}

export function useFeatures() {
  const { state } = usePrototypeState();
  const all = (featuresRegistry.features ?? []) as FeatureManifest[];

  const activeIds = useMemo(() => {
    if (state.features.length > 0) return new Set(state.features);
    return new Set(defaultActiveFeatures(all));
  }, [state.features, all]);

  const activeFeatures = useMemo(
    () =>
      all.filter((f) => {
        if (!activeIds.has(f.id)) return false;
        if (f.personas && !f.personas.includes(state.persona)) return false;
        if (f.dataStates && !f.dataStates.includes(state.dataState)) return false;
        return true;
      }),
    [all, activeIds, state.persona, state.dataState]
  );

  const getContributions = (slotId: string): SlotContribution[] => {
    const out: SlotContribution[] = [];
    for (const f of activeFeatures) {
      const slots = f.contributions?.slots ?? [];
      for (const c of slots) {
        if (c.slot === slotId) out.push({ slot: c.slot, component: c.component, feature: f });
      }
    }
    return out;
  };

  const isActive = (id: string) => activeIds.has(id);

  return { allFeatures: all, activeFeatures, getContributions, isActive };
}
