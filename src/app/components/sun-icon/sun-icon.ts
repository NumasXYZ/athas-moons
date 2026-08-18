import { Component, input } from '@angular/core';

export type SunIconKind = 'high' | 'low' | 'ascending' | 'descending';

@Component({
  selector: 'app-sun-icon',
  standalone: true,
  imports: [],
  templateUrl: './sun-icon.html',
  styleUrl: './sun-icon.scss',
})
export class SunIcon {
  readonly kind = input.required<SunIconKind>();
}
