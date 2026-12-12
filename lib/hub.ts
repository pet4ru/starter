import type { Message } from './types';

type Listener = (message: Message) => void;
type PresenceListener = (count: number) => void;

const listeners = new Set<Listener>();
const presenceListeners = new Set<PresenceListener>();

function notifyPresence() {
  const count = listeners.size;

  for (const listener of presenceListeners) {
    try {
      listener(count);
    } catch {
      // слушатель мог отключиться
    }
  }
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  notifyPresence();

  return () => {
    if (listeners.delete(listener)) {
      notifyPresence();
    }
  };
}

export function subscribePresence(listener: PresenceListener): () => void {
  presenceListeners.add(listener);

  return () => {
    presenceListeners.delete(listener);
  };
}

export function publish(message: Message): void {
  for (const listener of listeners) {
    try {
      listener(message);
    } catch {
      // слушатель мог отключиться
    }
  }
}

export function subscribersCount(): number {
  return listeners.size;
}