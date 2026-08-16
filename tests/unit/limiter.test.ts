import { describe, expect, it } from "vitest";
import { createLimiter } from "@/lib/limiter";

describe("bounded limiter", () => {
  it("holds a slot until release after the caller finishes early", async () => {
    const limiter = createLimiter(1);
    let secondStarted = false;

    await limiter.acquire();
    const waiting = limiter.acquire().then(() => {
      secondStarted = true;
    });

    await Promise.resolve();
    expect(secondStarted).toBe(false);

    limiter.release();
    await waiting;
    expect(secondStarted).toBe(true);
    limiter.release();
  });

  it("runs at most the configured number of tasks", async () => {
    const limiter = createLimiter(2);
    let active = 0;
    let peak = 0;

    const task = async () => {
      active += 1;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setTimeout(resolve, 20));
      active -= 1;
    };

    await Promise.all([limiter.run(task), limiter.run(task), limiter.run(task)]);
    expect(peak).toBe(2);
  });
});
