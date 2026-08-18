import { Injectable, computed, signal } from '@angular/core';
import {
  DAYS_PER_YEAR,
  FREE_YEAR_EPOCH_KINGS_AGE,
  FREE_YEAR_EPOCH_YEAR,
  GUTHAY,
  RAL,
  WEEKDAY_NAMES,
  YEARS_PER_KINGS_AGE,
  YEAR_ENTRIES,
  yearName,
} from './calendar-data';
import { angularDistance, moonState } from './astronomy';
import { formatHour, ordinal } from './format';

const yearsElapsedAtFreeYearEpoch =
  (FREE_YEAR_EPOCH_KINGS_AGE - 1) * YEARS_PER_KINGS_AGE + (FREE_YEAR_EPOCH_YEAR - 1);

@Injectable({ providedIn: 'root' })
export class CalendarService {
  readonly entries = YEAR_ENTRIES;

  readonly kingsAge = signal(190);
  readonly yearInAge = signal(26);
  readonly entryIndex = signal(0);
  readonly day = signal(1);
  readonly hour = signal(0);

  readonly currentEntry = computed(() => this.entries[this.entryIndex()]);
  readonly maxDay = computed(() => this.currentEntry().length);

  readonly yearsElapsed = computed(
    () => (this.kingsAge() - 1) * YEARS_PER_KINGS_AGE + (this.yearInAge() - 1),
  );
  readonly freeYear = computed(() => this.yearsElapsed() - yearsElapsedAtFreeYearEpoch + 1);
  readonly yearNameStr = computed(() => yearName(this.yearInAge()));
  readonly season = computed(() => this.currentEntry().season);

  /** A festival day (1-5) maps onto the same sequence as a month day: Oneday..Fiveday. */
  readonly weekdayName = computed(() => WEEKDAY_NAMES[(this.day() - 1) % WEEKDAY_NAMES.length]);

  /** Continuous day count since K.A. 1, Year 1, Dominary 1st, midnight (fractional part = time of day). */
  readonly absoluteDay = computed(
    () =>
      this.yearsElapsed() * DAYS_PER_YEAR +
      this.currentEntry().startOffset +
      (this.day() - 1) +
      this.hour() / 24,
  );

  readonly ral = computed(() => moonState(RAL, this.absoluteDay(), this.hour()));
  readonly guthay = computed(() => moonState(GUTHAY, this.absoluteDay(), this.hour()));

  /** True when Ral & Guthay sit within ~1 day-of-arc of each other - a conjunction. */
  readonly inConjunction = computed(
    () => angularDistance(this.ral().elongationDeg, this.guthay().elongationDeg) < 3,
  );

  readonly isHighestSun = computed(
    () => this.currentEntry().name === 'Dominary' && this.day() === 1,
  );
  readonly isLowSun = computed(
    () => this.currentEntry().name === 'Morrow' && this.day() === 3,
  );

  readonly dateLabel = computed(() => `${this.currentEntry().name} ${ordinal(this.day())}`);

  readonly timeLabel = computed(() => formatHour(this.hour()));

  readonly longDateString = computed(
    () =>
      `K.A. ${this.kingsAge()}.${this.yearInAge()} (F.Y. ${this.freeYear()}) - ${this.yearNameStr()} - ${this.dateLabel()} - ${this.timeLabel()}`,
  );

  setKingsAge(value: number): void {
    this.kingsAge.set(Math.max(1, Math.round(value)));
  }

  setYearInAge(value: number): void {
    const clamped = Math.min(YEARS_PER_KINGS_AGE, Math.max(1, Math.round(value)));
    this.yearInAge.set(clamped);
  }

  setEntryIndex(index: number): void {
    const clamped = Math.min(this.entries.length - 1, Math.max(0, Math.round(index)));
    this.entryIndex.set(clamped);
    if (this.day() > this.entries[clamped].length) {
      this.day.set(this.entries[clamped].length);
    }
  }

  setDay(value: number): void {
    const clamped = Math.min(this.maxDay(), Math.max(1, Math.round(value)));
    this.day.set(clamped);
  }

  setHour(value: number): void {
    const clamped = Math.min(24, Math.max(0, value));
    this.hour.set(clamped);
  }
}
