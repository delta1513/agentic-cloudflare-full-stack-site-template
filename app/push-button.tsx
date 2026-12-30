"use client";

import { useEffect, useId, useRef, useState } from "react";

/** A panel-mount push button, seen from the front: black bezel, concave red cap. */
export default function PushButton({ disabled }: { disabled: boolean }) {
  // Used as a React key: a new key remounts the cap, which restarts its CSS animation.
  const [presses, setPresses] = useState(0);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const refocus = useRef(false);
  const paint = (name: string) => `url(#${id}${name})`;

  // Disabling a focused button drops focus to <body>, which would block the next
  // Enter or Space. Give it back once the action is done.
  useEffect(() => {
    if (disabled || !refocus.current) return;
    refocus.current = false;
    if (document.activeElement === document.body) {
      button.current?.focus({ preventScroll: true });
    }
  }, [disabled]);

  return (
    <button
      ref={button}
      type="submit"
      className="push-button"
      disabled={disabled}
      aria-label="Increment"
      onClick={(event) => {
        refocus.current = document.activeElement === event.currentTarget;
        setPresses((n) => n + 1);
      }}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${id}bezel`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a4b4f" />
            <stop offset="0.5" stopColor="#2a2b2e" />
            <stop offset="1" stopColor="#1a1b1d" />
          </linearGradient>
          {/* Light comes from above, so a dish is dark at the top and light at the bottom. */}
          <linearGradient id={`${id}dish`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8f1a1c" />
            <stop offset="0.5" stopColor="#b92a2a" />
            <stop offset="1" stopColor="#d9473f" />
          </linearGradient>
          <linearGradient id={`${id}rim`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e0605a" />
            <stop offset="1" stopColor="#8a1719" />
          </linearGradient>
          <radialGradient id={`${id}glow`} cx="0.5" cy="0.86" r="0.5">
            <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r="48" fill={paint("bezel")} stroke="#6a6c71" />
        <circle cx="50" cy="50" r="38" fill="#0c0c0d" />

        <g key={presses} className={presses > 0 ? "cap is-released" : "cap"}>
          <circle cx="50" cy="50" r="35.5" fill={paint("rim")} />
          <circle cx="50" cy="50" r="32.5" fill={paint("dish")} />
          <circle cx="50" cy="50" r="32.5" fill={paint("glow")} />
          <circle className="cap-shade" cx="50" cy="50" r="35.5" />
        </g>
      </svg>
    </button>
  );
}
