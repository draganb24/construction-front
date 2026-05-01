import { Component, Inject } from '@angular/core';
import {
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
  MAT_DIALOG_DATA
} from '@angular/material/dialog';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { WorkerResponseInterface } from '../interfaces/worker-response.interface';
import { MatError, MatInputModule, MatLabel } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-worker-dialog',
  templateUrl: './worker-dialog.component.html',
  styleUrls: [ './worker-dialog.component.scss' ],
  standalone: true,
  imports: [
    MatDialogContent,
    ReactiveFormsModule,
    MatDialogActions,
    MatDialogTitle,
    MatFormFieldModule,
    MatInputModule,
    MatLabel,
    MatError,
    MatButtonModule
  ]
})
export class WorkerDialogComponent {
  form!: FormGroup;
  isEdit: boolean = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<WorkerDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data?: WorkerResponseInterface
  ) {
    this.isEdit = !!data;

    this.form = this.fb.group({
      firstName: [ data?.firstName ?? '', Validators.required ],
      lastName: [ data?.lastName ?? '', Validators.required ]
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.dialogRef.close({
        ...this.data,   // keeps id when editing
        ...this.form.value
      });
    }
  }

  close(): void {
    this.dialogRef.close();
  }
}

