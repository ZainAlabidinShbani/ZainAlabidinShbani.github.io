/**
 * Focus orbit (desktop), in the SVG's own units: the stage is 16:10, the
 * chip sits at (cx, cy), and the four nodes sit on the ellipse at ±NODE_ANGLE
 * from the horizontal: top-left, top-right, bottom-left, bottom-right.
 */
export const FOCUS_ORBIT = {
  width: 1600,
  height: 1000,
  cx: 800,
  cy: 560,
  rx: 416,
  ry: 220,
  nodeAngle: (43 * Math.PI) / 180,
} as const;

export const focusNodePoint = (index: number) => {
  const { cx, cy, rx, ry, nodeAngle } = FOCUS_ORBIT;
  const sideX = index % 2 === 0 ? -1 : 1;
  const sideY = index < 2 ? -1 : 1;
  return {
    x: cx + sideX * rx * Math.cos(nodeAngle),
    y: cy + sideY * ry * Math.sin(nodeAngle),
  };
};
