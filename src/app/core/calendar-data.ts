/**
 * Data derived from the Merchant's Calendar 1.0 readme (Dave Ries-Clark / The Dragon's Sanctum)
 * and the Athasian calendar as documented at neilclennan.net/oldsite/Athas/Merchants_Calendar.html
 * and the King's Age year-name timeline (pvv.ntnu.no King's Age Calendar/Timeline of Athas).
 *
 * Year = 3 seasons x (4 months of 30 days + 1 festival week of 5 days) = 375 days.
 * Year begins mid-"High Sun" season, at Dominary 1 (Highest Sun).
 */

export type Season = 'High Sun' | 'Sun Descending' | 'Sun Ascending';

export interface YearEntry {
  /** Display name of the month or festival week. */
  name: string;
  /** Length in days: 30 for months, 5 for festival weeks. */
  length: number;
  /** Whether this entry is a 5-day festival week rather than a 30-day month. */
  isFestival: boolean;
  season: Season;
  /** Number of days elapsed in the year before this entry starts (0-based). */
  startOffset: number;
}

function buildYear(): YearEntry[] {
  const raw: Array<[string, number, boolean, Season]> = [
    ['Dominary', 30, false, 'High Sun'],
    ['Sedulous', 30, false, 'High Sun'],
    ['Fortuary', 30, false, 'Sun Descending'],
    ['Macro', 30, false, 'Sun Descending'],
    ['Dessalia', 5, true, 'Sun Descending'],
    ['Fifthover', 30, false, 'Sun Descending'],
    ['Hexameron', 30, false, 'Sun Descending'],
    ['Morrow', 30, false, 'Sun Ascending'],
    ['Octavus', 30, false, 'Sun Ascending'],
    ['Assalia', 5, true, 'Sun Ascending'],
    ['Thaumast', 30, false, 'Sun Ascending'],
    ['Anabasis', 30, false, 'Sun Ascending'],
    ['Hoard', 30, false, 'High Sun'],
    ['Flagstaad', 30, false, 'High Sun'],
    ['Zenalia', 5, true, 'High Sun'],
  ];
  let offset = 0;
  return raw.map(([name, length, isFestival, season]) => {
    const entry: YearEntry = { name, length, isFestival, season, startOffset: offset };
    offset += length;
    return entry;
  });
}

/** The 15 entries (12 months + 3 festival weeks) that make up one 375-day Athasian year, in order. */
export const YEAR_ENTRIES: YearEntry[] = buildYear();

/** URL-friendly slug for a month/festival name, e.g. "Dominary" -> "dominary". */
export function entrySlug(name: string): string {
  return name.toLowerCase();
}

/** Looks up an entry index by its slug (case-insensitive), or null if it doesn't match any entry. */
export function entryIndexFromSlug(slug: string): number | null {
  const index = YEAR_ENTRIES.findIndex((entry) => entrySlug(entry.name) === slug.toLowerCase());
  return index === -1 ? null : index;
}

export const DAYS_PER_YEAR = 375;

/** The 6-day week used within the 12 standard months (5 weeks x 6 days = 30). */
export const WEEKDAY_NAMES = ['Oneday', 'Twosday', 'Threesday', 'Foursday', 'Fiveday', 'Sixday'];

/**
 * The 11-stage Endlean cycle, tied to the movement of Ral & Guthay: the two moons return to
 * full-conjunction at the start of stage 1 of every King's Age (see readme III.D.1 & III.C.2).
 */
export const ENDLEAN_STAGES = [
  "Ral's", "Friend's", "Desert's", "Priest's", "Wind's", "Dragon's",
  "Mountain's", "King's", "Silt's", "Enemy's", "Guthay's",
];

/** The 7-stage Seofean cycle. Combined with the Endlean cycle it names each of the 77 years of a King's Age. */
export const SEOFEAN_STAGES = [
  'Fury', 'Contemplation', 'Vengeance', 'Slumber', 'Defiance', 'Reverence', 'Agitation',
];

export const YEARS_PER_KINGS_AGE = 77;

/** Free Year 1 = King's Age 190, year 26 (Priest's Defiance) - the death of Kalak. */
export const FREE_YEAR_EPOCH_KINGS_AGE = 190;
export const FREE_YEAR_EPOCH_YEAR = 26;

/** Combine the Endlean/Seofean stage for a given year-within-King's-Age (1-77) into its year name. */
export function yearName(yearInKingsAge: number): string {
  const endlean = ENDLEAN_STAGES[(yearInKingsAge - 1) % ENDLEAN_STAGES.length];
  const seofean = SEOFEAN_STAGES[(yearInKingsAge - 1) % SEOFEAN_STAGES.length];
  return `${endlean} ${seofean}`;
}

export interface MoonConstants {
  name: string;
  /** Orbital (full-cycle) period in days. Ral: 33, Guthay: 125 (readme III.C.1). */
  periodDays: number;
  /** Description colour used for rendering. */
  color: string;
}

export const RAL: MoonConstants = { name: 'Ral', periodDays: 33, color: '#8fbf6b' };
export const GUTHAY: MoonConstants = { name: 'Guthay', periodDays: 125, color: '#e8c86a' };
