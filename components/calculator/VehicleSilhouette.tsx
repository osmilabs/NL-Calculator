import type { BodyType } from "@/lib/vehicles";

/**
 * Generic side-on silhouettes, one per body shape, all facing right on the same
 * ground line so any mix of them reads as one set. The body takes the car's
 * accent colour; glass, tyres and shadow are shared.
 */

type Shape = {
  body: string;
  glass: string;
  /** x positions of the window pillars that split the glass. */
  pillars: number[];
  /** Top and bottom y of the pillars. */
  pillarSpan: [number, number];
  wheels: [number, number];
  wheelY: number;
  wheelR: number;
  /** Optional roof rails, drawn in the tyre colour. */
  rails?: string;
  /** Optional extra detail drawn over the body (e.g. a ute's tray rail). */
  detail?: string;
};

const SHAPES: Record<BodyType, Shape> = {
  hatch: {
    body: "M16 42 L14 33 Q14 26 18 22 L24 15 Q26 13 30 13 L64 13 Q68 13 71 15 L84 24 L98 27 Q105 28.5 106 34 L106 40 Q106 42 103 42 L95.5 42 A9.5 9.5 0 0 0 76.5 42 L41.5 42 A9.5 9.5 0 0 0 22.5 42 Z",
    glass: "M21 24 L26 16.5 Q28 15 31 15 L64 15 Q67.5 15 70 17 L80 24 Z",
    pillars: [50],
    pillarSpan: [14, 25],
    wheels: [32, 86],
    wheelY: 42,
    wheelR: 8,
  },
  sedan: {
    body: "M10 42 L8 34 Q8 29 14 28 L30 27 L44 17 Q47 15 52 15 L72 15 Q76 15 79 17 L92 26 L106 29 Q112 30 112 35 L112 40 Q112 42 109 42 L101.5 42 A9.5 9.5 0 0 0 82.5 42 L37.5 42 A9.5 9.5 0 0 0 18.5 42 Z",
    glass: "M34 26 L45.5 18.5 Q48 17 52 17 L71 17 Q75 17 77.5 19 L88 26 Z",
    pillars: [61],
    pillarSpan: [16, 27],
    wheels: [28, 92],
    wheelY: 42,
    wheelR: 8,
  },
  suv: {
    body: "M11 38 L9 25 Q9 17 14 14 L20 11 Q22 10 26 10 L68 10 Q73 10 77 12.5 L89 22 L105 24.5 Q112 26 112 32 L112 36 Q112 38 109 38 L103 38 A11 11 0 0 0 81 38 L39 38 A11 11 0 0 0 17 38 Z",
    glass: "M13 22.5 L14 18 Q15 15.5 18 14 L22 12.5 Q24 12 27 12 L67 12 Q71 12 74.5 14 L85 22.5 Z",
    pillars: [32, 54],
    rails: "M24 7.5 H66 V11 H24 Z",
    pillarSpan: [11, 23.5],
    wheels: [28, 92],
    wheelY: 40.5,
    wheelR: 9.5,
  },
  "large-suv": {
    body: "M6 38 L4 22 Q4 14 10 12 L16 9.5 Q18 8.5 22 8.5 L76 8.5 Q81 8.5 85 11 L96 21 L110 23.5 Q116 25 116 31 L116 36 Q116 38 113 38 L105 38 A11 11 0 0 0 83 38 L37 38 A11 11 0 0 0 15 38 Z",
    glass: "M8 21 L9 16 Q10 13.5 14 12 L18 10.8 Q20 10.5 23 10.5 L75 10.5 Q79 10.5 82.5 12.5 L92 21 Z",
    pillars: [32, 58],
    rails: "M22 6 H74 V9.5 H22 Z",
    pillarSpan: [9.5, 22],
    wheels: [26, 94],
    wheelY: 40.5,
    wheelR: 9.5,
  },
  ute: {
    body: "M6 38 L4 24 L4 22 L50 22 L52 12 Q53 10 56 10 L80 10 Q84 10 86 12 L96 22 L110 25 Q116 26.5 116 32 L116 36 Q116 38 113 38 L105 38 A11 11 0 0 0 83 38 L35 38 A11 11 0 0 0 13 38 Z",
    glass: "M54.5 21 L55.5 13.5 Q56 12 58.5 12 L80 12 Q83 12 85 14 L92 21 Z",
    pillars: [71],
    pillarSpan: [11, 22],
    wheels: [24, 94],
    wheelY: 40.5,
    wheelR: 9.5,
    detail: "M4 22 L50 22 L50 24.5 L4 24.5 Z",
  },
};

type Props = {
  body: BodyType;
  color: string;
};

export function VehicleSilhouette({ body, color }: Props) {
  const shape = SHAPES[body];
  const [top, bottom] = shape.pillarSpan;
  return (
    <svg className="vehicle-silhouette" viewBox="0 0 120 54" aria-hidden focusable="false">
      <ellipse cx="60" cy="50.5" rx="54" ry="2.2" fill="var(--ink)" opacity="0.12" />
      <path d={shape.body} fill={color} />
      <path d={shape.glass} fill="#e3f1ef" />
      {shape.pillars.map((x) => (
        <rect key={x} x={x} y={top} width="2.4" height={bottom - top} fill={color} />
      ))}
      {shape.rails ? <path d={shape.rails} fill="var(--ink)" /> : null}
      {shape.detail ? <path d={shape.detail} fill="#000" opacity="0.18" /> : null}
      {shape.wheels.map((x) => (
        <g key={x}>
          <circle cx={x} cy={shape.wheelY} r={shape.wheelR} fill="var(--ink)" />
          <circle cx={x} cy={shape.wheelY} r={shape.wheelR * 0.45} fill="#cfdcda" />
        </g>
      ))}
    </svg>
  );
}
