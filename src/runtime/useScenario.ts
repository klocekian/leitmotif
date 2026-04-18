import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePrototypeState } from './usePrototypeState';
import { usePrototypeStore } from './store';
import type { PersonaId, DataStateId } from './usePrototypeState';

export interface ScenarioStep {
  route: string;
  persona?: PersonaId;
  dataState?: DataStateId;
  features?: string[];
  inject?: Record<string, string>;
  promptInjection?: string;
  cannedResponse?: { trigger: string; response: string };
  annotation: string;
  _sourceFeature?: string;
  _slot?: string;
}

export interface Scenario {
  id: string;
  label: string;
  description?: string;
  steps: ScenarioStep[];
}

const compiledModules = import.meta.glob('../scenarios/compiled/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, Scenario>;

const SCENARIOS: Record<string, Scenario> = Object.fromEntries(
  Object.values(compiledModules).map((s) => [s.id, s])
);

export function getScenarioById(id: string | null): Scenario | null {
  if (!id) return null;
  return SCENARIOS[id] ?? null;
}

export function listScenarios(): Scenario[] {
  return Object.values(SCENARIOS);
}

export function useScenario() {
  const { state, set } = usePrototypeState();
  const navigate = useNavigate();
  const mergeInjection = usePrototypeStore((s) => s.mergeScenarioInjection);

  const scenario = useMemo(() => getScenarioById(state.scenario), [state.scenario]);
  const currentStep = useMemo<ScenarioStep | null>(() => {
    if (!scenario) return null;
    return scenario.steps[state.step] ?? null;
  }, [scenario, state.step]);
  const totalSteps = scenario?.steps.length ?? 0;

  // Apply step side-effects: navigation, persona/dataState overrides, and data injections.
  useEffect(() => {
    if (!scenario || !currentStep) return;
    if (currentStep.route && currentStep.route !== window.location.pathname) {
      navigate({ pathname: currentStep.route, search: window.location.search });
    }
    const updates: Parameters<typeof set>[0] = {};
    if (currentStep.persona) updates.persona = currentStep.persona;
    if (currentStep.dataState) updates.dataState = currentStep.dataState;
    if (Object.keys(updates).length) set(updates);
    if (currentStep.inject) {
      for (const [entity, filename] of Object.entries(currentStep.inject)) {
        mergeInjection(scenario.id, entity, { __override: filename });
      }
    }
  }, [scenario?.id, state.step]);

  const advance = () => {
    if (!scenario) return;
    const next = Math.min(state.step + 1, scenario.steps.length - 1);
    set({ step: next });
  };
  const retreat = () => {
    if (!scenario) return;
    const next = Math.max(0, state.step - 1);
    set({ step: next });
  };
  const exit = () => set({ scenario: null, step: 0 });

  return {
    scenario,
    currentStep,
    stepIndex: state.step,
    totalSteps,
    advance,
    retreat,
    exit,
  };
}
