import { Component, computed, inject } from '@angular/core';
import { CalendarService } from '../../core/calendar.service';
import { sunPositionDeg } from '../../core/astronomy';
import { moonPhasePath } from '../../core/moon-phase-path';

interface SkyBody {
  x: number;
  y: number;
  r: number;
  color: string;
  glow?: string;
  label: string;
  labelY: number;
  visible: boolean;
  phasePath?: string;
  shadowColor?: string;
}

const CX = 200;
const CY = 170;
const RADIUS = 150;
const LABEL_GAP = 6;
/** Labels normally sit above the disk; below this height they'd run off the top of the viewBox, so flip below instead. */
const MIN_LABEL_TOP = 14;

function positionToPoint(positionDeg: number) {
  const rad = (positionDeg * Math.PI) / 180;
  return {
    x: CX - RADIUS * Math.cos(rad),
    y: CY - RADIUS * Math.sin(rad),
  };
}

/** Picks a label y-position above the disk, or below it when near the top of the sky (zenith) would clip. */
function labelY(y: number, r: number): number {
  const above = y - r - LABEL_GAP;
  return above >= MIN_LABEL_TOP ? above : y + r + LABEL_GAP + 9;
}

@Component({
  selector: 'app-sky-view',
  standalone: true,
  imports: [],
  templateUrl: './sky-view.html',
  styleUrl: './sky-view.scss',
})
export class SkyView {
  readonly cal = inject(CalendarService);
  readonly cx = CX;
  readonly cy = CY;
  readonly radius = RADIUS;

  readonly sunPos = computed(() => sunPositionDeg(this.cal.hour()));

  readonly sun = computed<SkyBody>(() => {
    const pos = this.sunPos();
    const { x, y } = positionToPoint(pos);
    return {
      x,
      y,
      r: 14,
      color: '#ff7a1a',
      glow: '#ff7a1a',
      label: 'The Dark Sun',
      labelY: labelY(y, 14),
      visible: pos >= 0 && pos <= 180,
    };
  });

  readonly ral = computed<SkyBody>(() => {
    const state = this.cal.ral();
    const { x, y } = positionToPoint(state.positionDeg);
    return {
      x,
      y,
      r: 9,
      color: state.color,
      label: 'Ral',
      labelY: labelY(y, 9),
      visible: state.aboveHorizon,
      phasePath: moonPhasePath(x, y, 9, state.elongationDeg),
      shadowColor: '#1b2a1f',
    };
  });

  readonly guthay = computed<SkyBody>(() => {
    const state = this.cal.guthay();
    const { x, y } = positionToPoint(state.positionDeg);
    return {
      x,
      y,
      r: 13,
      color: state.color,
      label: 'Guthay',
      labelY: labelY(y, 13),
      visible: state.aboveHorizon,
      phasePath: moonPhasePath(x, y, 13, state.elongationDeg),
      shadowColor: '#3a2f13',
    };
  });
}
