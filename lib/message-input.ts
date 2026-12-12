import { MessageInput, type MessageInputType } from './schema';

export type ParseResult =
  | { ok: true; value: MessageInputType }
  | { ok: false; error: string };

/**
 * TODO 2 (5–10 минут). MessageInput.safeParse — по аналогии с parsePost.
 * Тесты: lib/message-input.test.ts.
 */
export function parseMessage(raw: unknown): ParseResult {
  const result = MessageInput.safeParse(raw);

  if (!result.success) {
    return {
      ok: false,
      error: result.error.issues[0].message,
    };
  }

  return {
    ok: true,
    value: result.data,
  };
}