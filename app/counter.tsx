"use client";

import { useActionState } from "react";
import { increment } from "./actions";

export default function Counter({ initialCount }: { initialCount: number }) {
  const [state, action, pending] = useActionState(increment, { count: initialCount });

  return (
    <form action={action} className="counter">
      <output data-testid="count">{state.count}</output>
      <button type="submit" disabled={pending}>
        Increment
      </button>
      {state.error && <span role="alert">{state.error}</span>}
    </form>
  );
}
