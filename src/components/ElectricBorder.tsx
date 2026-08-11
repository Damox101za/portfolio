import { useId, type CSSProperties, type ReactNode } from "react";
import "./ElectricBorder.css";

interface ElectricBorderProps {
  children: ReactNode;
  color?: string;
  speed?: number;
  thickness?: number;
  className?: string;
  style?: CSSProperties;
}

export default function ElectricBorder({
  children,
  color = "#7c3aed",
  speed = 1,
  thickness = 2,
  className = "",
  style,
}: ElectricBorderProps) {
  const filterId = useId().replace(/:/g, "");

  return (
    <div
      className={`electric-border ${className}`}
      style={{ "--eb-color": color, "--eb-thickness": `${thickness}px`, ...style } as CSSProperties}
    >
      <svg className="electric-border__svg" aria-hidden="true">
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.01 0.15"
            numOctaves={2}
            seed={2}
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              dur={`${6 / speed}s`}
              values="0.01 0.15;0.02 0.18;0.01 0.15"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={8} />
        </filter>
        <rect
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx="12"
          className="electric-border__outline"
          style={{ filter: `url(#${filterId})` }}
        />
      </svg>
      <div className="electric-border__content">{children}</div>
    </div>
  );
}
