import { isClient } from './env';

export interface Timer {
  clear: () => void
}

const NOOP_TIMER: Timer = {
  clear: (): void => {},
};

export function createTimeout(callback: () => void, delayMs: number): Timer {
  if (!isClient()) {
    return NOOP_TIMER;
  }

  const id = window.setTimeout(callback, delayMs);

  return {
    clear: (): void => {
      window.clearTimeout(id);
    },
  };
}
