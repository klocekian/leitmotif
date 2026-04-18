import { loadCachedResponse, saveCachedResponse } from './sessionStorage';

// Simple, fast string hash (FNV-1a). Good enough for session cache keys.
function hash(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16);
}

export function hashPrompt(prompt: string): string {
  return hash(prompt);
}

export function hashMessage(message: string): string {
  return hash(message);
}

export function getCached(prompt: string, message: string): string | null {
  return loadCachedResponse(hashPrompt(prompt), hashMessage(message));
}

export function setCached(prompt: string, message: string, response: string): void {
  saveCachedResponse(hashPrompt(prompt), hashMessage(message), response);
}
