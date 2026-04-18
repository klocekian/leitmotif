import { useMemo } from 'react';
import adminPersona from '../data/personas/admin.json';
import powerUserPersona from '../data/personas/power-user.json';
import newRepPersona from '../data/personas/new-rep.json';
import { usePrototypeState, type PersonaId } from './usePrototypeState';

export interface Persona {
  id: PersonaId;
  name: string;
  role: string;
  bio: string;
  defaultFeatures: string[];
  overrides?: Record<string, unknown>;
}

const PERSONAS: Record<PersonaId, Persona> = {
  admin: adminPersona as Persona,
  'power-user': powerUserPersona as Persona,
  'new-rep': newRepPersona as Persona,
};

export function usePersona() {
  const { state } = usePrototypeState();
  const persona = useMemo(() => PERSONAS[state.persona] ?? PERSONAS.admin, [state.persona]);
  return persona;
}
