import {
  subscribe,
  subscribePresence,
  subscribersCount,
} from '@/lib/hub';
import { formatSse, SSE_HEADERS } from '@/lib/sse';
import type { Message } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const encoder = new TextEncoder();
  let unsubscribe: () => void = () => undefined;
  let unsubscribePresence: () => void = () => undefined;
  let heartbeat: ReturnType<typeof setInterval> | undefined;

  const stream = new ReadableStream({
    start(controller) {
      const send = (payload: unknown) => {
        controller.enqueue(encoder.encode(formatSse(payload)));
      };

      send({ type: 'ready' });

      unsubscribe = subscribe((message: Message) =>
        send({ type: 'message', ...message }),
      );

      unsubscribePresence = subscribePresence((count: number) =>
        send({ type: 'presence', count }),
      );

      send({ type: 'presence', count: subscribersCount() });

      heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(': ping\n\n'));
        } catch {
          // поток закрыт
        }
      }, 15_000);
    },
    cancel() {
      unsubscribe();
      unsubscribePresence();
      if (heartbeat) clearInterval(heartbeat);
    },
  });

  return new Response(stream, { headers: SSE_HEADERS });
}