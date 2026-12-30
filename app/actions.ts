"use server";

import { env } from "cloudflare:workers";

export type CounterState = { count: number; error?: string };

/** Adds one to the count in KV. KV has no atomic add, so simultaneous clicks can be lost. */
export async function increment(previous: CounterState): Promise<CounterState> {
  // One fixed key, so all users share the limit.
  const { success } = await env.COUNTER_LIMIT.limit({ key: "increment" });
  if (!success) {
    return { count: previous.count, error: "Too many presses. Try again in a minute." };
  }

  try {
    const count = Number((await env.COUNTER.get("count")) ?? 0) + 1;
    await env.COUNTER.put("count", String(count));
    return { count };
  } catch (error) {
    // KV rejects more than one write per second to the same key.
    console.error("Could not update the counter", error);
    return { count: previous.count, error: "Could not save. Wait a second and try again." };
  }
}
