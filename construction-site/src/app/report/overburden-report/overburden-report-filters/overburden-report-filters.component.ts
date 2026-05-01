import {
  Component,
  ChangeDetectionStrategy,
  model,
  output,
  OutputEmitterRef,
  ModelSignal,
  computed,
  Signal,
  inject,
  linkedSignal, WritableSignal, effect
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MatOption } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatChip, MatChipSet, MatChipsModule } from '@angular/material/chips';
import { ReactiveFormsModule } from '@angular/forms';
import { MatAutocomplete, MatAutocompleteTrigger } from '@angular/material/autocomplete';
import { MachineResponseInterface } from '../../../machine/interfaces/machine-response.interface';
import { MachineService } from '../../../machine/machine.service';
import { WorkerResponseInterface } from '../../../worker/interfaces/worker-response.interface';
import { WorkerService } from '../../../worker/worker.service';
import { HttpResourceRef } from '@angular/common/http';
import { PageResponseInterface } from '../../../shared/interfaces/page-response.interface';
import { MachineInterface } from '../../../machine/interfaces/machine.interface';
import { WorkerInterface } from '../../../worker/interfaces/worker.interface';
import { FilterStateInterface } from './interfaces/filter-state.interface';
import { FilterKey } from './filter-key';
import { FiltersQueryInterface } from './interfaces/filters-query.interface';
import { ActiveFiltersInterface } from './interfaces/active-filters.interface';

@Component({
  selector: 'app-overburden-report-filters',
  standalone: true,
  templateUrl: './overburden-report-filters.component.html',
  styleUrls: [ './overburden-report-filters.component.scss' ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatButtonModule,
    MatChipSet,
    MatChip,
    MatChipsModule,
    ReactiveFormsModule,
    MatAutocompleteTrigger,
    MatAutocomplete,
    MatOption
  ]
})
export class OverburdenReportFiltersComponent {

  private machineService: MachineService = inject(MachineService);
  private workerService: WorkerService = inject(WorkerService);

  readonly machinesResource: HttpResourceRef<PageResponseInterface<MachineInterface> | undefined> =
    this.machineService.getMachinesResource();
  readonly workersResource: HttpResourceRef<PageResponseInterface<WorkerInterface> | undefined> =
    this.workerService.getWorkersResource();

  constructor() {
    effect((): void => {
      this.filtersChange.emit(this.filtersQuery());
    });
  }

  filtersQuery: Signal<FiltersQueryInterface> = computed((): FiltersQueryInterface => {
    const state: FilterStateInterface = this.filterState();

    return {
      workerId: state.worker?.id ?? null,
      machineId: state.machine?.id ?? null,
      startDate: this.startDate(),
      endDate: this.endDate()
    };
  });

  filterState: ModelSignal<FilterStateInterface> = model<FilterStateInterface>({
    workerInput: '',
    machineInput: '',
    worker: null,
    machine: null
  });

  machines: WritableSignal<MachineInterface[]> = linkedSignal((): MachineInterface[] =>
    this.machinesResource.value()?.content ?? []
  );

  workers: WritableSignal<WorkerInterface[]> = linkedSignal((): WorkerInterface[] =>
    this.workersResource.value()?.content ?? []
  );

  startDate: ModelSignal<Date | null> = model<Date | null>(null);
  endDate: ModelSignal<Date | null> = model<Date | null>(null);
  clear: OutputEmitterRef<void> = output<void>();

  filtersChange: OutputEmitterRef<{
    workerId: number | null;
    machineId: number | null;
    startDate: Date | null;
    endDate: Date | null;
  }> = output();

  private filterConfig = {
    worker: {
      inputKey: 'workerInput',
      entityKey: 'worker',
      display: this.displayWorker
    },
    machine: {
      inputKey: 'machineInput',
      entityKey: 'machine',
      display: this.displayMachine
    }
  } as const;

  activeFilters: Signal<ActiveFiltersInterface> = computed((): ActiveFiltersInterface => {
    const state: FilterStateInterface = this.filterState();
    const start: Date | null = this.startDate();
    const end: Date | null = this.endDate();

    return {
      worker: state.worker,
      machine: state.machine,
      start,
      end,
      hasAny:
        state.worker ||
        state.machine ||
        start ||
        end
    };
  });

  filteredWorkers: Signal<WorkerInterface[]> = computed((): WorkerInterface[] => {
    const workers: WorkerInterface[] = this.workers();
    const input: string = this.filterState().workerInput.toLowerCase();

    return workers.filter(w =>
      `${ w.firstName } ${ w.lastName }`.toLowerCase().includes(input)
    );
  });

  filteredMachines: Signal<MachineInterface[]> = computed((): MachineInterface[] => {
    const machines: MachineInterface[] = this.machines();
    const input: string = this.filterState().machineInput.toLowerCase();

    return machines.filter(m =>
      m.name.toLowerCase().includes(input)
    );
  });

  filterUi = [
    {
      key: 'worker',
      label: 'Radnik',
      input: (): string => this.filterState().workerInput,
      display: this.displayWorker,
      filtered: this.filteredWorkers,
      setInput: (v: string): void => this.setWorkerInput(v),
      select: (v: any): void => this.selectWorker(v),
      optionLabel: (w: any): string => `${ w.firstName } ${ w.lastName }`
    },
    {
      key: 'machine',
      label: 'Mašina',
      input: (): string => this.filterState().machineInput,
      display: this.displayMachine,
      filtered: this.filteredMachines,
      setInput: (v: string): void => this.setMachineInput(v),
      select: (v: any): void => this.selectMachine(v),
      optionLabel: (m: any): any => m.name
    }
  ];

  worker: Signal<string> = computed((): string => {
    const state: FilterStateInterface = this.filterState();
    return state.worker
      ? this.displayWorker(state.worker)
      : state.workerInput;
  });

  machine: Signal<string> = computed((): string => {
    const state: FilterStateInterface = this.filterState();
    return state.machine
      ? this.displayMachine(state.machine)
      : state.machineInput;
  });

  displayWorker(worker: WorkerResponseInterface | null): string {
    return worker ? `${ worker.firstName } ${ worker.lastName }` : '';
  }

  displayMachine(machine: MachineResponseInterface | null): string {
    return machine ? machine.name : '';
  }

  setWorkerInput(value: string): void {
    this.setInput('worker', value);
  }

  setMachineInput(value: string): void {
    this.setInput('machine', value);
  }

  setInput(filter: FilterKey, value: string): void {
    const config = this.filterConfig[filter];

    this.filterState.update(s => ({
      ...s,
      [config.inputKey]: value,
      [config.entityKey]: null
    }));
  }

  selectWorker(worker: WorkerResponseInterface): void {
    this.selectEntity('worker', worker);
  }

  selectMachine(machine: MachineResponseInterface): void {
    this.selectEntity('machine', machine);
  }

  selectEntity(filter: FilterKey, entity: any): void {
    const config = this.filterConfig[filter];

    this.filterState.update(s => ({
      ...s,
      [config.entityKey]: entity
    }));
  }

  clearWorker(): void {
    this.clearFilter('worker');
  }

  clearMachine(): void {
    this.clearFilter('machine');
  }

  clearFilter(filter: FilterKey): void {
    const config = this.filterConfig[filter];

    this.filterState.update(s => ({
      ...s,
      [config.entityKey]: null,
      [config.inputKey]: ''
    }));
  }

  onInputValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

}
