import { Routes } from '@angular/router';
import { CalendarPage } from './pages/calendar-page/calendar-page';

/**
 * A date deep-links entirely as path segments: /:ka/:year/:month/:day/:time
 * (e.g. /190/26/dominary/1/10-30). The 4-segment form (no :time) is kept matching so links
 * shared before the time segment existed still resolve - CalendarPage falls back to their
 * legacy ?hour= query param in that case. See CalendarPage for the param <-> service sync.
 */
export const routes: Routes = [
  { path: ':ka/:year/:month/:day/:time', component: CalendarPage },
  { path: ':ka/:year/:month/:day', component: CalendarPage },
  { path: '', component: CalendarPage },
];
