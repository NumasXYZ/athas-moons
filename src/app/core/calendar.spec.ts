import { TestBed } from '@angular/core/testing';
import { CalendarService } from './calendar.service';

describe('CalendarService', () => {
  let cal: CalendarService;

  beforeEach(() => {
    cal = TestBed.inject(CalendarService);
  });

  it('anchors King\'s Age 1, year 1, Dominary 1st at midnight to a full Ral/Guthay conjunction', () => {
    cal.setKingsAge(1);
    cal.setYearInAge(1);
    cal.setEntryIndex(0); // Dominary
    cal.setDay(1);
    cal.setHour(0);

    expect(cal.ral().phaseName).toBe('Full');
    expect(cal.guthay().phaseName).toBe('Full');
    expect(cal.inConjunction()).toBe(true);
  });

  it('places Low Sun at noon on Morrow 3rd, the exact middle of the 375-day year', () => {
    cal.setEntryIndex(7); // Morrow
    cal.setDay(3);
    cal.setHour(12);

    expect(cal.isLowSun()).toBe(true);
    const dayOfYear = cal.currentEntry().startOffset + (cal.day() - 1) + cal.hour() / 24;
    expect(dayOfYear).toBeCloseTo(187.5, 5);
  });

  it('matches the readme\'s worked example: K.A. 190.26, Dominary 1st = F.Y. 1, Priest\'s Defiance', () => {
    cal.setKingsAge(190);
    cal.setYearInAge(26);
    cal.setEntryIndex(0);
    cal.setDay(1);
    cal.setHour(0);

    expect(cal.freeYear()).toBe(1);
    expect(cal.yearNameStr()).toBe("Priest's Defiance");
  });

  it('matches the readme\'s worked example: K.A. 190.77, Zenalia 5th = F.Y. 52, Guthay\'s Agitation, with Guthay full', () => {
    cal.setKingsAge(190);
    cal.setYearInAge(77);
    cal.setEntryIndex(14); // Zenalia
    cal.setDay(5);
    cal.setHour(12);

    expect(cal.freeYear()).toBe(52);
    expect(cal.yearNameStr()).toBe("Guthay's Agitation");
    expect(cal.guthay().phaseName).toBe('Full');
  });

  it('matches the readme\'s worked example: K.A. 190.32 = F.Y. 7, Enemy\'s Slumber', () => {
    cal.setKingsAge(190);
    cal.setYearInAge(32);

    expect(cal.freeYear()).toBe(7);
    expect(cal.yearNameStr()).toBe("Enemy's Slumber");
  });
});
