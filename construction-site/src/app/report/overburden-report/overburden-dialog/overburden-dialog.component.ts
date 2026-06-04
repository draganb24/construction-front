import {
  Component,
  computed,
  inject,
  Inject,
  OnInit,
  Signal,
  signal,
  WritableSignal
} from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormControl,
  AbstractControl
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { DateAdapter, MatNativeDateModule } from '@angular/material/core';
import { MatDivider } from '@angular/material/divider';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { CommonModule } from '@angular/common';
import { WorkerService } from '../../../worker/worker.service';
import { MachineService } from '../../../machine/machine.service';
import { MachineAutocompleteInterface } from './interfaces/machine-autocomplete.interface';
import { WorkerAutocompleteInterface } from './interfaces/worker-autocomplete.interface';
import {
  MatTimepicker,
  MatTimepickerInput,
  MatTimepickerToggle
} from '@angular/material/timepicker';
import { OverburdenReportResponseInterface } from '../interfaces/overburden-report-response.interface';
import { HttpResourceRef } from '@angular/common/http';
import { PageResponseInterface } from '../../../shared/interfaces/page-response.interface';
import { WorkerInterface } from '../../../worker/interfaces/worker.interface';
import { MachineInterface } from '../../../machine/interfaces/machine.interface';
import { OverburdenReportRequestInterface } from '../interfaces/overburden-report-request.interface';

@Component({
  selector: 'app-overburden-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDivider,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatAutocompleteModule,
    MatTimepickerInput,
    MatTimepickerToggle,
    MatTimepicker
  ],
  templateUrl: './overburden-dialog.component.html',
  styleUrls: [ './overburden-dialog.component.scss' ]
})
export class OverburdenDialogComponent implements OnInit {

  form!: FormGroup;

  private workerService: WorkerService = inject(WorkerService);
  private machineService: MachineService = inject(MachineService);

  readonly workersResource: HttpResourceRef<PageResponseInterface<WorkerInterface> | undefined> =
    this.workerService.getWorkersResource();
  readonly machinesResource: HttpResourceRef<PageResponseInterface<MachineInterface> | undefined> =
    this.machineService.getMachinesResource();

  workers: Signal<WorkerInterface[]> = computed((): WorkerInterface[] =>
    this.workersResource.value()?.content ?? []
  );

  machines: Signal<MachineInterface[]> = computed((): MachineInterface[] =>
    this.machinesResource.value()?.content ?? []
  );

  workerFilters: WritableSignal<string>[] = [];
  machineFilters: WritableSignal<string>[] = [];

  isEdit: boolean = false;

  private readonly _adapter: DateAdapter<unknown, unknown> =
    inject<DateAdapter<unknown, unknown>>(DateAdapter);

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<OverburdenDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data?: OverburdenReportResponseInterface
  ) {
    this.isEdit = !!data;

    this.form = this.fb.group({
      reportDate: [ '', Validators.required ],
      description: [ '', Validators.required ],
      note: [ '' ],
      entries: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this._adapter.setLocale('bg-BG');
    if (this.data) {
      this.patchForm(this.data);
    }
  }

  private patchForm(data: OverburdenReportRequestInterface): void {
    this.form.patchValue({
      reportDate: data.reportDate,
      description: data.description,
      note: data.note
    });

    if (data.entries) {
      data.entries.forEach((e: any): void => {
        this.addEntry();

        const entry: AbstractControl =
          this.entries.at(this.entries.length - 1);

        entry.patchValue({
          worker: e.worker ?? { id: e.workerId, firstName: '', lastName: '' },
          machine: e.machine ?? { id: e.machineId, name: '' },
          startWorkTime: e.startWorkTime ? new Date(`1970-01-01T${ e.startWorkTime }`) : null,
          endWorkTime: e.endWorkTime ? new Date(`1970-01-01T${ e.endWorkTime }`) : null,
          startWorkTimeGPRS: e.startWorkTimeGPRS ? new Date(`1970-01-01T${ e.startWorkTimeGPRS }`) : null,
          endWorkTimeGPRS: e.endWorkTimeGPRS ? new Date(`1970-01-01T${ e.endWorkTimeGPRS }`) : null,
          tripCount: e.tripCount,
          kilometers: e.kilometers,
          machineHours: e.machineHours,
          fuelConsumption: e.fuelConsumption,
          tons: e.tons,
          stdRange: e.stdRange,
          note: e.note
        });
      });
    }
  }

  get entries(): FormArray {
    return this.form.get('entries') as FormArray;
  }

  addEntry(): void {
    const workerFilter: WritableSignal<string> = signal('');
    const machineFilter: WritableSignal<string> = signal('');

    this.workerFilters.push(workerFilter);
    this.machineFilters.push(machineFilter);

    const entry = this.fb.group({
      worker: new FormControl<WorkerAutocompleteInterface | string>('', { nonNullable: true }),
      machine: new FormControl<MachineAutocompleteInterface | string>('', { nonNullable: true }),
      startWorkTime: [ null ],
      endWorkTime: [ null ],
      startWorkTimeGPRS: [ null ],
      endWorkTimeGPRS: [ null ],
      tripCount: [ 0 ],
      kilometers: [ 0 ],
      machineHours: [ 0 ],
      fuelConsumption: [ 0 ],
      tons: [ 0 ],
      kmPerTone: [ { value: 0, disabled: true } ],
      mhPerTone: [ { value: 0, disabled: true } ],
      stdRange: [ '' ],
      note: [ '' ]
    });

    entry.valueChanges.subscribe(values => {
      const tons: number = Number(values.tons) || 0;
      const km: number = Number(values.kilometers) || 0;
      const mh: number = Number(values.machineHours) || 0;

      entry.get('kmPerTone')!.setValue(
        tons > 0 ? km / tons : 0,
        { emitEvent: false }
      );

      entry.get('mhPerTone')!.setValue(
        tons > 0 ? mh / tons : 0,
        { emitEvent: false }
      );
    });

    this.entries.push(entry);
  }

  filteredWorkers: (index: number) => Signal<WorkerAutocompleteInterface[]> = (index: number):
    Signal<WorkerAutocompleteInterface[]> =>
    computed((): WorkerInterface[] => {
      const search: string = this.workerFilters[index]().toLowerCase();

      return this.workers().filter(w =>
        `${ w.firstName } ${ w.lastName }`
          .toLowerCase()
          .includes(search)
      );
    });

  filteredMachines: (index: number) => Signal<MachineAutocompleteInterface[]> =
    (index: number): Signal<MachineAutocompleteInterface[]> =>
      computed((): MachineInterface[] => {
        const search: string = this.machineFilters[index]().toLowerCase();

        return this.machines().filter(m =>
          m.name
            .toLowerCase()
            .includes(search)
        );
      });

  removeEntry(index: number): void {
    this.entries.removeAt(index);
  }

  displayWorker(worker: WorkerAutocompleteInterface): string {
    return worker ? `${ worker.firstName } ${ worker.lastName }` : '';
  }

  displayMachine(machine: MachineAutocompleteInterface): string {
    return machine ? machine.name : '';
  }

  submit(): void {
    if (this.form.invalid) return;

    const payload: any = this.form.getRawValue();

    const formatTime: (date: Date | null) => string | null = (date: Date | null): string | null => {
      if (!date) return null;

      const hours: string = date.getHours().toString().padStart(2, '0');
      const minutes: string = date.getMinutes().toString().padStart(2, '0');

      return `${ hours }:${ minutes }`;
    };
    payload.reportDate = this.formatDate(payload.reportDate);

    payload.entries = payload.entries.map((e: any): any => ({
      ...e,
      startWorkTime: formatTime(e.startWorkTime),
      endWorkTime: formatTime(e.endWorkTime),
      startWorkTimeGPRS: formatTime(e.startWorkTimeGPRS),
      endWorkTimeGPRS: formatTime(e.endWorkTimeGPRS),
      workerId: typeof e.worker === 'object' ? e.worker.id : e.workerId,
      machineId: typeof e.machine === 'object' ? e.machine.id : e.machineId
    }));

    this.dialogRef.close(payload);
  }

  cancel(): void {
    this.dialogRef.close();
  }

  private formatDate(date: Date | null): string | null {
    if (!date) return null;

    const year: number = date.getFullYear();
    const month: string = String(date.getMonth() + 1).padStart(2, '0');
    const day: string = String(date.getDate()).padStart(2, '0');

    return `${ year }-${ month }-${ day }`;
  }

}
