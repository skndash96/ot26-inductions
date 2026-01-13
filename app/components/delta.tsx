import * as React from "react"

export default function DeltaIcon(props: React.PropsWithoutRef<{width?: string | number; height?: string | number;}>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 487 468"
      {...props}
    >
      <path
        fill="url(#a)"
        d="m.305 393.116 13.23-71.004 472.818 12.84-13.231 71.004L.305 393.116Z"
      />
      <path
        fill="url(#b)"
        d="m456.704 427.201-65.827 29.724L131.185 61.6l65.827-29.723L456.704 427.2Z"
      />
      <path
        fill="url(#c)"
        d="m256.971.68 59.247 41.309-206.494 425.536-59.248-41.309L256.971.68Z"
      />
      <defs>
        <linearGradient
          id="a"
          x1={243.329}
          x2={243.329}
          y1={0.68}
          y2={467.525}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#14FF00" />
          <stop offset={1} stopColor="#00FF75" />
        </linearGradient>
        <linearGradient
          id="b"
          x1={243.329}
          x2={243.329}
          y1={0.68}
          y2={467.525}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#14FF00" />
          <stop offset={1} stopColor="#00FF75" />
        </linearGradient>
        <linearGradient
          id="c"
          x1={243.329}
          x2={243.329}
          y1={0.68}
          y2={467.525}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#14FF00" />
          <stop offset={1} stopColor="#00FF75" />
        </linearGradient>
      </defs>
    </svg>
  );
}
