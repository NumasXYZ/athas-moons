import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalendarService } from '../../core/calendar.service';
import { Season } from '../../core/calendar-data';
import { SunIcon, SunIconKind } from '../sun-icon/sun-icon';

const SEASON_ICON_KIND: Record<Season, SunIconKind> = {
  'High Sun': 'high',
  'Sun Descending': 'descending',
  'Sun Ascending': 'ascending',
};

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [FormsModule, SunIcon],
  templateUrl: './date-picker.html',
  styleUrl: './date-picker.scss',
})
export class DatePicker {
  readonly cal = inject(CalendarService);

  readonly seasonIconKind = computed(() => SEASON_ICON_KIND[this.cal.season()]);

  get entryOptions() {
    return this.cal.entries.map((entry, index) => ({ index, entry }));
  }

  get dayOptions(): number[] {
    return Array.from({ length: this.cal.maxDay() }, (_, i) => i + 1);
  }

  onKingsAgeChange(value: string): void {
    this.cal.setKingsAge(Number(value));
  }

  onYearChange(value: string): void {
    this.cal.setYearInAge(Number(value));
  }

  onEntryChange(value: string): void {
    this.cal.setEntryIndex(Number(value));
  }

  onDayChange(value: string): void {
    this.cal.setDay(Number(value));
  }

  onHourChange(value: string): void {
    this.cal.setHour(Number(value));
  }
}
