import { createContext, ReactNode, useContext, useMemo } from 'react';
import { assemblePrompt } from './assemblePrompt';
import { usePersona } from '../runtime/usePersona';
import { usePrototypeState } from '../runtime/usePrototypeState';
import { useScenario } from '../runtime/useScenario';
import { useData } from '../runtime/useData';

interface LLMContextValue {
  assembled: string;
  surface: string;
  apiKey: string | null;
}

const LLMContext = createContext<LLMContextValue | null>(null);

export function LLMProvider({ children }: { children: ReactNode }) {
  const persona = usePersona();
  const { state } = usePrototypeState();
  const { currentStep } = useScenario();
  const contacts = useData('contacts').data;
  const deals = useData('deals').data;
  const companies = useData('companies').data;

  const assembled = useMemo(() => {
    return assemblePrompt({
      persona,
      dataState: state.dataState,
      dataSnapshot: { contacts, deals, companies },
      scenarioStep: currentStep,
      surface: window.location.pathname,
    });
  }, [persona, state.dataState, currentStep, contacts, deals, companies]);

  const value: LLMContextValue = {
    assembled,
    surface: window.location.pathname,
    apiKey: (import.meta.env?.VITE_ANTHROPIC_API_KEY as string) ?? null,
  };

  return <LLMContext.Provider value={value}>{children}</LLMContext.Provider>;
}

export function useLLMContext(): LLMContextValue {
  const ctx = useContext(LLMContext);
  if (!ctx) throw new Error('useLLMContext must be used inside <LLMProvider>');
  return ctx;
}

export function useAssembledPrompt(): string {
  return useLLMContext().assembled;
}
