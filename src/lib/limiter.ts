export type Limiter = {
  acquire: () => Promise<void>;
  release: () => void;
  run: <T>(task: () => Promise<T>) => Promise<T>;
};

export function createLimiter(limit: number): Limiter {
  let active = 0;
  const waiting: Array<() => void> = [];

  async function acquire(): Promise<void> {
    if (active >= limit) {
      await new Promise<void>((resolve) => {
        waiting.push(resolve);
      });
    }
    active += 1;
  }

  function release(): void {
    if (active === 0) {
      return;
    }
    active -= 1;
    waiting.shift()?.();
  }

  async function run<T>(task: () => Promise<T>): Promise<T> {
    await acquire();
    try {
      return await task();
    } finally {
      release();
    }
  }

  return { acquire, release, run };
}
