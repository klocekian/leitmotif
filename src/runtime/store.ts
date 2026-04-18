import { create } from 'zustand';

interface ScenarioDataState {
  [scenarioId: string]: { [entity: string]: unknown };
}

interface PrototypeStore {
  scenarioData: ScenarioDataState;
  mergeScenarioInjection: (scenarioId: string, entity: string, payload: unknown) => void;
  clearScenarioData: (scenarioId: string) => void;
}

export const usePrototypeStore = create<PrototypeStore>((set) => ({
  scenarioData: {},
  mergeScenarioInjection: (scenarioId, entity, payload) =>
    set((s) => ({
      scenarioData: {
        ...s.scenarioData,
        [scenarioId]: { ...(s.scenarioData[scenarioId] ?? {}), [entity]: payload },
      },
    })),
  clearScenarioData: (scenarioId) =>
    set((s) => {
      const next = { ...s.scenarioData };
      delete next[scenarioId];
      return { scenarioData: next };
    }),
}));
