import { Component, ChangeDetectionStrategy, input, InputSignal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'empty-state.component.html',
  styleUrls: ['./empty-state.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmptyStateComponent {

  title: InputSignal<string> = input<string>('Nema rezultata');

  description: InputSignal<string | null> = input<string | null>(null);

}
