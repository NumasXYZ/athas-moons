/**
 * Moon phase & sky-position model for Ral and Guthay.
 *
 * From the readme (III.C.1): Ral orbits every 33 days, Guthay every 125 days, and the two meet
 * as full moons in conjunction once every 11 years (the Endlean Cycle) - which is exactly
 * lcm(33, 125) = 4125 days = 11 x 375-day years. We anchor day 0 (King's Age 1, Year 1 "Ral's
 * Fury", Dominary 1st, midnight) at that full-moon conjunction, since every King's Age begins
 * with a year of Ral's Fury (readme III.C.2).
 *
 * Each moon's "elongation" is its angular separation from the dark sun (0deg = new/same
 * direction as the sun, 180deg = full/opposite the sun). Because both moons appear to sweep
 * across the sky with Athas's daily rotation (same as the sun), a moon's position in the sky at
 * a given hour is simply the sun's position for that hour, offset by the moon's elongation.
 * This reproduces the readme's own description: the hour/turn controls sweep the sky (rise/set),
 * while the day control advances the phase (II, "watch the moons go through their phases with
 * the day adjustment").
 */

export interface MoonState {
  name: string;
  color: string;
  /** 0 (new) - 1 (full). */
  illumination: number;
  phaseName: string;
  /** Elongation from the dark sun, 0-360deg. 0=new, 180=full. */
  elongationDeg: number;
  /** Position in the sky, 0-360deg. 0=rising (east horizon), 90=zenith, 180=setting (west horizon), 270=nadir. */
  positionDeg: number;
  aboveHorizon: boolean;
  riseHour: number;
  setHour: number;
}

const DEG_TO_RAD = Math.PI / 180;

export function normalizeDeg(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

/** Elongation (0-360) of a moon of the given orbital period on the given absolute day. */
export function elongationDeg(periodDays: number, absoluteDay: number): number {
  return normalizeDeg(180 + (360 * absoluteDay) / periodDays);
}

export function illuminationFraction(elongation: number): number {
  return (1 - Math.cos(elongation * DEG_TO_RAD)) / 2;
}

const PHASE_NAMES = [
  'New', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous',
  'Full', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent',
];

export function phaseName(elongation: number): string {
  const idx = Math.round(normalizeDeg(elongation) / 45) % 8;
  return PHASE_NAMES[idx];
}

/** Sun's position in the sky (deg) for a given hour-of-day (0-24). Sunrise=6:00 -> 0deg, noon=12:00 -> 90deg (zenith). */
export function sunPositionDeg(hour: number): number {
  return normalizeDeg((hour - 6) * 15);
}

export function moonPositionDeg(sunPos: number, elongation: number): number {
  return normalizeDeg(sunPos + elongation);
}

/** Hour-of-day (0-24) at which a moon of the given elongation rises (position = 0deg). */
export function riseHour(elongation: number): number {
  return ((6 - elongation / 15) % 24 + 24) % 24;
}

/** Hour-of-day (0-24) at which a moon of the given elongation sets (position = 180deg). */
export function setHour(elongation: number): number {
  return ((6 + (180 - elongation) / 15) % 24 + 24) % 24;
}

export function moonState(
  moon: { name: string; periodDays: number; color: string },
  absoluteDay: number,
  hour: number,
): MoonState {
  const elong = elongationDeg(moon.periodDays, absoluteDay);
  const sunPos = sunPositionDeg(hour);
  const pos = moonPositionDeg(sunPos, elong);
  return {
    name: moon.name,
    color: moon.color,
    illumination: illuminationFraction(elong),
    phaseName: phaseName(elong),
    elongationDeg: elong,
    positionDeg: pos,
    aboveHorizon: pos >= 0 && pos <= 180,
    riseHour: riseHour(elong),
    setHour: setHour(elong),
  };
}

/** How close two elongations are, in degrees, accounting for wraparound - used to flag conjunctions. */
export function angularDistance(a: number, b: number): number {
  const diff = Math.abs(normalizeDeg(a) - normalizeDeg(b));
  return Math.min(diff, 360 - diff);
}
