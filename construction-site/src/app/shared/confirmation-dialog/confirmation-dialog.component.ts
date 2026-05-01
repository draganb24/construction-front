import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogModule
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ConfirmationDialogDataInterface } from './interfaces/confirmation-dialog-data.interface';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  templateUrl: './confirmation-dialog.component.html',
  styleUrls: [ './confirmation-dialog.component.scss' ],
  imports: [
    MatDialogModule,
    MatButtonModule
  ]
})
export class ConfirmationDialogComponent {

  constructor(
    private dialogRef: MatDialogRef<ConfirmationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmationDialogDataInterface
  ) {}

  close(result: boolean): void {
    this.dialogRef.close(result);
  }
}
