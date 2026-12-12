import { PostInput, type PostInputType } from './schema';

export type ParseResult =
  | { ok: true; value: PostInputType }
  | { ok: false; error: string };

export function parsePost(raw: unknown): ParseResult {
  const result = PostInput.safeParse(raw);

  if (result.success) {
    return { ok: true, value: result.data };
  }

  return { ok: false, error: result.error.issues[0].message };
}