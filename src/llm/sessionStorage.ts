const CONV_PREFIX = 'prototype:conversation:';
const SCENARIO_PREFIX = 'prototype:scenario-data:';
const CACHE_PREFIX = 'prototype:llm-cache:';

export interface LLMMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  ts: number;
}

function safeGet(key: string): string | null {
  try {
    return typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(key, value);
  } catch {
    // Session storage full or disabled — silently ignore.
  }
}

function safeRemove(key: string): void {
  try {
    if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export function loadConversation(conversationId: string): LLMMessage[] {
  const raw = safeGet(CONV_PREFIX + conversationId);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveConversation(conversationId: string, messages: LLMMessage[]): void {
  safeSet(CONV_PREFIX + conversationId, JSON.stringify(messages));
}

export function clearConversation(conversationId: string): void {
  safeRemove(CONV_PREFIX + conversationId);
}

export function loadScenarioData(scenarioId: string): Record<string, unknown> {
  const raw = safeGet(SCENARIO_PREFIX + scenarioId);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveScenarioData(scenarioId: string, data: Record<string, unknown>): void {
  safeSet(SCENARIO_PREFIX + scenarioId, JSON.stringify(data));
}

interface CachedResponse {
  response: string;
  cachedAt: number;
}

const CACHE_TTL_MS = 30 * 60 * 1000;

export function loadCachedResponse(promptHash: string, messageHash: string): string | null {
  const raw = safeGet(CACHE_PREFIX + promptHash + ':' + messageHash);
  if (!raw) return null;
  try {
    const parsed: CachedResponse = JSON.parse(raw);
    if (Date.now() - parsed.cachedAt > CACHE_TTL_MS) return null;
    return parsed.response;
  } catch {
    return null;
  }
}

export function saveCachedResponse(
  promptHash: string,
  messageHash: string,
  response: string
): void {
  const entry: CachedResponse = { response, cachedAt: Date.now() };
  safeSet(CACHE_PREFIX + promptHash + ':' + messageHash, JSON.stringify(entry));
}
