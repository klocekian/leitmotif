import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export type PersonaId = 'admin' | 'power-user' | 'new-rep';
export type DataStateId = 'empty' | 'growing' | 'mature';

export interface PrototypeState {
  persona: PersonaId;
  dataState: DataStateId;
  features: string[];
  scenario: string | null;
  step: number;
  designMode: boolean;
}

const DEFAULTS: PrototypeState = {
  persona: 'admin',
  dataState: 'mature',
  features: [],
  scenario: null,
  step: 0,
  designMode: false,
};

function parseFeatures(raw: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function usePrototypeState() {
  const [params, setParams] = useSearchParams();

  const state = useMemo<PrototypeState>(() => {
    const persona = (params.get('persona') as PersonaId) || DEFAULTS.persona;
    const dataState = (params.get('dataState') as DataStateId) || DEFAULTS.dataState;
    const features = params.has('features')
      ? parseFeatures(params.get('features'))
      : DEFAULTS.features;
    const scenario = params.get('scenario');
    const step = Number.parseInt(params.get('step') ?? '0', 10) || 0;
    const designMode = params.get('designMode') === '1';
    return { persona, dataState, features, scenario, step, designMode };
  }, [params]);

  const set = useCallback(
    (partial: Partial<PrototypeState>) => {
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        if (partial.persona !== undefined) next.set('persona', partial.persona);
        if (partial.dataState !== undefined) next.set('dataState', partial.dataState);
        if (partial.features !== undefined) {
          if (partial.features.length === 0) next.delete('features');
          else next.set('features', partial.features.join(','));
        }
        if (partial.scenario !== undefined) {
          if (partial.scenario === null) next.delete('scenario');
          else next.set('scenario', partial.scenario);
        }
        if (partial.step !== undefined) next.set('step', String(partial.step));
        if (partial.designMode !== undefined) {
          next.set('designMode', partial.designMode ? '1' : '0');
        }
        return next;
      });
    },
    [setParams]
  );

  const setPersona = useCallback((id: PersonaId) => set({ persona: id }), [set]);
  const setDataState = useCallback((id: DataStateId) => set({ dataState: id }), [set]);
  const toggleFeature = useCallback(
    (id: string) => {
      const exists = state.features.includes(id);
      const features = exists ? state.features.filter((f) => f !== id) : [...state.features, id];
      set({ features });
    },
    [set, state.features]
  );
  const setScenarioStep = useCallback((step: number) => set({ step }), [set]);
  const toggleDesignMode = useCallback(
    () => set({ designMode: !state.designMode }),
    [set, state.designMode]
  );

  const shareURL = useCallback(() => window.location.href, []);

  return {
    state,
    set,
    setPersona,
    setDataState,
    toggleFeature,
    setScenarioStep,
    toggleDesignMode,
    shareURL,
  };
}
