/**
 * TODO 3 (5–10 минут). Кадр SSE: "data: " + JSON.stringify(payload) + "\n\n".
 * Тесты: lib/sse.test.ts.
 */
export function formatSse(payload: unknown): string {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

export const SSE_HEADERS = {
  'Content-Type': 'text/event-stream',
  'Cache-Control': 'no-cache, no-transform',
  Connection: 'keep-alive',
} as const;
