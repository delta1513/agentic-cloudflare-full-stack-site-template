"use client";

import { useActionState } from "react";
import { increment } from "./actions";
import BigRedButton from "./big-red-button";

export default function Counter({ initialCount }: { initialCount: number }) {
  const [state, action, pending] = useActionState(increment, { count: initialCount });

  return (
    <form action={action} className="counter">
      <output data-testid="count">{state.count}</output>
      <BigRedButton disabled={pending} />
      {state.error && <span role="alert">{state.error}</span>}
    </form>
  );
}
