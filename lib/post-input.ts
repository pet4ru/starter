import { PostInput, type PostInputType } from './schema';

export type ParseResult =
  | { ok: true; value: PostInputType }
  | { ok: false; error: string };

/**
 * TODO 1 (10–15 минут). PostInput.safeParse:
 * успех → { ok: true, value }, ошибка → { ok: false, error: issues[0].message }.
 * Тесты: lib/post-input.test.ts.
 */
export function parsePost(raw: unknown): ParseResult {
  const result = PostInput.safeParse(raw);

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