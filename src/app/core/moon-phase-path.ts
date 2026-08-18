/**
 * Builds an SVG path for the illuminated (lit) portion of a moon disk.
 *
 * `elongationDeg` follows the app convention: 0 = new, 180 = full, 360 = new again.
 * The lit region is bounded by a fixed half-circle (the illuminated hemisphere: right side
 * while waxing [0,180), left side while waning [180,360)) and a terminator ellipse of
 * horizontal radius r*|cos(E)|. Within each half the ellipse's sweep direction flips at the
 * 90deg mark (crescent vs. gibbous) so the two curves cancel out to nothing at E=0/360 (new)
 * and combine into a full circle at E=180 (full).
 */
export function moonPhasePath(cx: number, cy: number, r: number, elongationDeg: number): string {
  const e = ((elongationDeg % 360) + 360) % 360; // 0..360
  const rx = Math.abs(Math.cos((e * Math.PI) / 180)) * r;
  const outerSweep = Math.floor(e / 180) % 2 === 0 ? 1 : 0; // right half while waxing, left while waning
  const innerSweep = Math.floor(e / 90) % 2 === 0 ? 0 : 1; // flips crescent <-> gibbous every quadrant
  const top = `${cx} ${cy - r}`;
  const bottom = `${cx} ${cy + r}`;
  return [
    `M ${top}`,
    `A ${r} ${r} 0 0 ${outerSweep} ${bottom}`,
    `A ${rx} ${r} 0 0 ${innerSweep} ${top}`,
    'Z',
  ].join(' ');
}
