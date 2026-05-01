import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MachineResponseInterface } from '../interfaces/machine-response.interface';

@Component({
  selector: 'app-machine-dialog',
  templateUrl: './machine-dialog.component.html',
  styleUrls: [ './machine-dialog.component.scss' ],
  standalone: true,
  imports: [
    MatDialogContent,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatDialogActions,
    MatDialogTitle,
    MatDialogTitle,
    MatDialogActions,
    MatInputModule,
    MatError,
    MatButtonModule
  ]
})
export class MachineDialogComponent {

  form!: FormGroup;
  isEdit: boolean = false;

  constructor(private fb: FormBuilder,
              private dialogRef: MatDialogRef<MachineDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data?: MachineResponseInterface
  ) {
    this.isEdit = !!data;

    this.form = this.fb.group({
      name: [ data?.name ?? '', Validators.required ]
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
