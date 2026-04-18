import { useCallback, useEffect, useState } from 'react';
import { useLLMContext } from './LLMProvider';
import { useScenario } from '../runtime/useScenario';
import {
  loadConversation,
  saveConversation,
  clearConversation,
  type LLMMessage,
} from './sessionStorage';
import { getCached, setCached } from './responseCache';

export interface UseMockLLMOptions {
  conversationId: string;
  surface: string;
}

export interface UseMockLLMResult {
  messages: LLMMessage[];
  send: (userMessage: string) => Promise<void>;
  isStreaming: boolean;
  reset: () => void;
  systemPrompt: string;
  isCannedActive: boolean;
}

export function useMockLLM(options: UseMockLLMOptions): UseMockLLMResult {
  const { assembled, apiKey } = useLLMContext();
  const { currentStep } = useScenario();
  const [messages, setMessages] = useState<LLMMessage[]>(() =>
    loadConversation(options.conversationId)
  );
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    saveConversation(options.conversationId, messages);
  }, [options.conversationId, messages]);

  const isCannedActive = Boolean(currentStep?.cannedResponse);

  const send = useCallback(
    async (userMessage: string) => {
      const userEntry: LLMMessage = { role: 'user', content: userMessage, ts: Date.now() };
      setMessages((prev) => [...prev, userEntry]);
      setIsStreaming(true);

      try {
        // Canned response wins for demo-critical moments.
        const canned = currentStep?.cannedResponse;
        if (canned && (canned.trigger === 'first-message' ? messages.length === 0 : true)) {
          const assistant: LLMMessage = {
            role: 'assistant',
            content: canned.response,
            ts: Date.now(),
          };
          setMessages((prev) => [...prev, assistant]);
          return;
        }

        // Response cache hit.
        const cached = getCached(assembled, userMessage);
        if (cached) {
          setMessages((prev) => [
            ...prev,
            { role: 'assistant', content: cached, ts: Date.now() },
          ]);
          return;
        }

        // Real API call.
        let content: string;
        if (apiKey) {
          content = await callAnthropic(apiKey, assembled, [...messages, userEntry]);
        } else {
          content =
            'Mock response (no VITE_ANTHROPIC_API_KEY set). In production this call would hit the Anthropic API with the assembled system prompt shown in the Design Mode LLM inspector.';
        }
        setCached(assembled, userMessage, content);
        setMessages((prev) => [...prev, { role: 'assistant', content, ts: Date.now() }]);
      } finally {
        setIsStreaming(false);
      }
    },
    [assembled, apiKey, currentStep, messages]
  );

  const reset = useCallback(() => {
    setMessages([]);
    clearConversation(options.conversationId);
  }, [options.conversationId]);

  return {
    messages,
    send,
    isStreaming,
    reset,
    systemPrompt: assembled,
    isCannedActive,
  };
}

async function callAnthropic(
  apiKey: string,
  system: string,
  messages: LLMMessage[]
): Promise<string> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    return `[LLM error ${res.status}] ${text}`;
  }
  const data = await res.json();
  const block = (data.content ?? []).find((b: any) => b.type === 'text');
  return block?.text ?? '(empty response)';
}
