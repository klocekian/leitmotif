import { useEffect, useMemo, useState } from 'react';
import { usePrototypeState } from './usePrototypeState';
import { usePersona } from './usePersona';
import { usePrototypeStore } from './store';

// Eager-load static data so we don't need a dynamic resolver for flat JSON.
import emptyContacts from '../data/states/empty/contacts.json';
import growingContacts from '../data/states/growing/contacts.json';
import matureContacts from '../data/states/mature/contacts.json';
import emptyDeals from '../data/states/empty/deals.json';
import growingDeals from '../data/states/growing/deals.json';
import matureDeals from '../data/states/mature/deals.json';
import emptyCompanies from '../data/states/empty/companies.json';
import growingCompanies from '../data/states/growing/companies.json';
import matureCompanies from '../data/states/mature/companies.json';

const DATA_INDEX: Record<string, Record<string, unknown>> = {
  empty: { contacts: emptyContacts, deals: emptyDeals, companies: emptyCompanies },
  growing: { contacts: growingContacts, deals: growingDeals, companies: growingCompanies },
  mature: { contacts: matureContacts, deals: matureDeals, companies: matureCompanies },
};

export function useData<T = unknown>(entity: string): { data: T | null; loading: boolean } {
  const { state } = usePrototypeState();
  const persona = usePersona();
  const scenarioData = usePrototypeStore((s) => s.scenarioData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 30);
    return () => clearTimeout(t);
  }, [state.dataState, state.persona, entity]);

  const data = useMemo<T | null>(() => {
    const base = (DATA_INDEX[state.dataState]?.[entity] as any) ?? null;
    if (!base) return null;
    const personaOverride = (persona.overrides as any)?.[entity];
    const scenarioInjection = state.scenario
      ? (scenarioData[state.scenario]?.[entity] as any)
      : null;
    if (!personaOverride && !scenarioInjection) return base as T;
    return { ...base, ...(personaOverride ?? {}), ...(scenarioInjection ?? {}) } as T;
  }, [state.dataState, state.scenario, entity, persona, scenarioData]);

  return { data, loading };
}
