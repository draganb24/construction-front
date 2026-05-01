import { Component, inject } from '@angular/core';
import { SpinnerService } from './spinner.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-global-spinner',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  templateUrl: './global-spinner.component.html',
  styleUrl: './global-spinner.component.scss',
})
export class GlobalSpinnerComponent {
  spinner: SpinnerService = inject(SpinnerService);
}
