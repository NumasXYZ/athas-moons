import { Component, effect, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { combineLatest } from 'rxjs';
import { DatePicker } from '../../components/date-picker/date-picker';
import { SkyView } from '../../components/sky-view/sky-view';
import { MoonCard } from '../../components/moon-card/moon-card';
import { CalendarService } from '../../core/calendar.service';
import { entryIndexFromSlug, entrySlug } from '../../core/calendar-data';
import { formatTimeSlug, parseTimeSlug } from '../../core/format';

/** Number(null) is 0 (not NaN), so an absent param must be checked before parsing, not after. */
function parseNumericParam(raw: string | null): number | null {
  if (raw === null || raw === '') return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

/**
 * Deep-links a date entirely as path segments: /:ka/:year/:month/:day/:time
 * (e.g. /190/26/dominary/1/10-30), and keeps the URL in sync with the calendar form as the
 * user changes it. Also accepts the older 4-segment form with a ?hour= query param, for links
 * shared before the :time segment existed.
 */
@Component({
  selector: 'app-calendar-page',
  standalone: true,
  imports: [DatePicker, SkyView, MoonCard],
  templateUrl: './calendar-page.html',
  styleUrl: './calendar-page.scss',
})
export class CalendarPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly cal = inject(CalendarService);

  constructor() {
    combineLatest([this.route.paramMap, this.route.queryParamMap])
      .pipe(takeUntilDestroyed())
      .subscribe(([params, query]) => this.applyFromRoute(params, query));

    effect(() => {
      const ka = this.cal.kingsAge();
      const year = this.cal.yearInAge();
      const month = entrySlug(this.cal.currentEntry().name);
      const day = this.cal.day();
      const time = formatTimeSlug(this.cal.hour());

      this.router.navigate([`/${ka}`, `${year}`, month, `${day}`, time], {
        replaceUrl: true,
      });
    });
  }

  private applyFromRoute(params: ParamMap, query: ParamMap): void {
    const ka = parseNumericParam(params.get('ka'));
    if (ka !== null) this.cal.setKingsAge(ka);

    const year = parseNumericParam(params.get('year'));
    if (year !== null) this.cal.setYearInAge(year);

    const monthSlug = params.get('month');
    const entryIndex = monthSlug ? entryIndexFromSlug(monthSlug) : null;
    if (entryIndex !== null) this.cal.setEntryIndex(entryIndex);

    const day = parseNumericParam(params.get('day'));
    if (day !== null) this.cal.setDay(day);

    const timeSlug = params.get('time');
    const time = timeSlug ? parseTimeSlug(timeSlug) : null;
    if (time !== null) {
      this.cal.setHour(time);
    } else {
      // Legacy 4-segment links used a ?hour= decimal query param instead.
      const legacyHour = parseNumericParam(query.get('hour'));
      if (legacyHour !== null) this.cal.setHour(legacyHour);
    }
  }
}
