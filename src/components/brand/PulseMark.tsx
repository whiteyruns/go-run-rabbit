// Go Run Rabbit "Pulse" mark: one line that runs, rises into two forward-leaning ears, and runs on.
// Geometry is fixed by the design system. Do not edit the path.
export const PULSE_PATH =
  "M10 120 H64 C 74 120, 78 112, 80 102 L 96 36 C 100 18, 118 18, 114 36 L 104 90 L 132 40 C 140 24, 158 30, 150 46 L 124 108 C 120 116, 124 120, 134 120 H230";

type Props = {
  width?: number;
  color?: string;
  /** Draw the line on once when the page loads (skipped for reduced motion). */
  animate?: boolean;
  className?: string;
  title?: string;
};

export default function PulseMark({ width = 240, color = "#FF5B00", animate = false, className, title = "Go Run Rabbit" }: Props) {
  const height = Math.round((width * 140) / 240);
  return (
    <svg
      role="img"
      aria-label={title}
      width={width}
      height={height}
      viewBox="0 0 240 140"
      className={className}
      style={{ display: "block", maxWidth: "100%", height: "auto" }}
    >
      <path
        d={PULSE_PATH}
        pathLength={1}
        fill="none"
        stroke={color}
        strokeWidth={14}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? "grr-draw" : undefined}
      />
    </svg>
  );
}
