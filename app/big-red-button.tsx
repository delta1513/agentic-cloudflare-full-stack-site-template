"use client";

import { useEffect, useId, useRef, useState } from "react";

export default function BigRedButton({ disabled }: { disabled: boolean }) {
  // Used as a React key: a new key remounts the element, which restarts its CSS animation.
  const [presses, setPresses] = useState(0);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const refocus = useRef(false);
  const paint = (name: string) => `url(#${id}${name})`;
  const pressed = presses > 0 ? " is-pressed" : "";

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
      className="big-red-button"
      disabled={disabled}
      aria-label="Increment"
      // Fires for pointer, Enter and Space alike.
      onClick={(event) => {
        refocus.current = document.activeElement === event.currentTarget;
        setPresses((n) => n + 1);
      }}
    >
      <svg viewBox="0 18 200 150" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={`${id}dome`} cx="0.38" cy="0.28" r="0.8">
            <stop offset="0" stopColor="#ff8a80" />
            <stop offset="0.35" stopColor="#f0262d" />
            <stop offset="0.75" stopColor="#c20a17" />
            <stop offset="1" stopColor="#6d0009" />
          </radialGradient>
          <linearGradient id={`${id}gloss`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}plate`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#eef0f3" />
            <stop offset="0.5" stopColor="#a7adb6" />
            <stop offset="1" stopColor="#d3d7dd" />
          </linearGradient>
          <linearGradient id={`${id}chrome`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#50555e" />
            <stop offset="0.25" stopColor="#f4f5f7" />
            <stop offset="0.6" stopColor="#8b919b" />
            <stop offset="0.82" stopColor="#dde0e5" />
            <stop offset="1" stopColor="#474c54" />
          </linearGradient>
          <linearGradient id={`${id}shade`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity="0.55" />
            <stop offset="0.3" stopColor="#000" stopOpacity="0" />
            <stop offset="0.7" stopColor="#000" stopOpacity="0.05" />
            <stop offset="1" stopColor="#000" stopOpacity="0.6" />
          </linearGradient>
          <pattern
            id={`${id}hazard`}
            width="22"
            height="22"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="22" height="22" fill="#ffc400" />
            <rect width="11" height="22" fill="#1d1d1f" />
          </pattern>
          {/* Everything above the near edge of the hole, so the dome cannot poke out below */}
          <clipPath id={`${id}hole`}>
            <path d="M0 0h200v101h-40a60 20.5 0 0 1-120 0H0z" />
          </clipPath>
        </defs>

        {/* Base: floor shadow, hazard-striped side, metal top with screws */}
        <ellipse cx="100" cy="137" rx="94" ry="30" fill="#000" opacity="0.22" />
        <path
          d="M10 111v21a90 31 0 0 0 180 0v-21z"
          fill={paint("hazard")}
        />
        <path d="M10 111v21a90 31 0 0 0 180 0v-21z" fill={paint("shade")} />
        <ellipse
          cx="100"
          cy="111"
          rx="89.5"
          ry="31"
          fill={paint("plate")}
          stroke="#6b7079"
        />
        {[
          [22, 111],
          [178, 111],
          [58, 134],
          [142, 134],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <ellipse rx="5" ry="3" fill="#7b818b" />
            <ellipse cy="-0.6" rx="3.8" ry="2.2" fill="#e4e6ea" />
            <path d="M-2.6 0.4 2.6-1.6" stroke="#5b606a" strokeWidth="1.1" />
          </g>
        ))}

        {/* Collar and the hole the dome sinks into */}
        <path d="M30 101v8a70 24 0 0 0 140 0v-8z" fill={paint("chrome")} />
        <ellipse cx="100" cy="101" rx="70" ry="24" fill={paint("chrome")} />
        <ellipse cx="100" cy="101" rx="60" ry="20.5" fill="#24070a" />

        <g clipPath={paint("hole")}>
          {/* Outer group follows :active, inner group springs back after each press */}
          <g className="brb-hold">
            <g key={presses} className={`brb-dome${pressed}`}>
              <path
                d="M43 91C43 54 68 33 100 33s57 21 57 58v10a57 19 0 0 1-114 0z"
                fill={paint("dome")}
              />
              <path
                d="M43 91a57 19 0 0 0 114 0"
                fill="none"
                stroke="#ff6b6b"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <ellipse
                cx="88"
                cy="53"
                rx="30"
                ry="15"
                fill={paint("gloss")}
                transform="rotate(-14 88 53)"
              />
              <circle cx="62" cy="76" r="3.5" fill="#fff" opacity="0.5" />
              <text x="100" y="91" className="brb-label">
                PUSH
              </text>
            </g>
          </g>
        </g>

        {/* Front lip of the collar, drawn over the dome so it can sink behind it */}
        <path
          d="M30 101a70 24 0 0 0 140 0h-10a60 20.5 0 0 1-120 0z"
          fill={paint("chrome")}
        />
        <path
          d="M40 101a60 20.5 0 0 0 120 0"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.7"
        />

        {presses > 0 && (
          <g key={presses} className="brb-flourish">
            <ellipse className="brb-ring" cx="100" cy="105" rx="72" ry="25" />
            <path
              className="brb-sparks"
              d="M45 55 30 45M67 36 59 24M100 31V21M133 36l8-12M155 55l15-10M38 78l-17-3M162 78l17-3"
            />
          </g>
        )}
      </svg>
    </button>
  );
}
