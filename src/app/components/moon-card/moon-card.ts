import { Component, computed, inject, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { CalendarService } from '../../core/calendar.service';
import { formatHour } from '../../core/format';
import { moonPhasePath } from '../../core/moon-phase-path';

@Component({
  selector: 'app-moon-card',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './moon-card.html',
  styleUrl: './moon-card.scss',
})
export class MoonCard {
  readonly cal = inject(CalendarService);
  readonly moon = input.required<'ral' | 'guthay'>();

  readonly diskR = 55;
  readonly diskCenter = 60;

  readonly lore = computed(() =>
    this.moon() === 'ral'
      ? 'The small, green moon with red hi-lights. Orbits every 33 days.'
      : 'The large, yellow moon. Orbits every 125 days.',
  );

  readonly state = computed(() => (this.moon() === 'ral' ? this.cal.ral() : this.cal.guthay()));

  readonly phasePath = computed(() =>
    moonPhasePath(this.diskCenter, this.diskCenter, this.diskR, this.state().elongationDeg),
  );

  readonly shadowColor = computed(() => (this.moon() === 'ral' ? '#1b2a1f' : '#3a2f13'));

  readonly riseLabel = computed(() => formatHour(this.state().riseHour));
  readonly setLabel = computed(() => formatHour(this.state().setHour));
}
