import {
  Component,
  inject,
  effect, EffectRef
} from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { WorkerService } from './worker.service';
import { WorkerResponseInterface } from './interfaces/worker-response.interface';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatOptionModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { SearchService } from '../shared/search.service';
import { WorkerDialogComponent } from './worker-dialog/worker-dialog.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { WorkerInterface } from './interfaces/worker.interface';
import { ToastService } from '../shared/toast/toast.service';
import { ConfirmationDialogComponent } from '../shared/confirmation-dialog/confirmation-dialog.component';
import { HttpResourceRef } from '@angular/common/http';
import { PageResponseInterface } from '../shared/interfaces/page-response.interface';
import { DataTableComponent } from '../shared/table/data-table.component';
import { DataTableColumnsInterface } from '../shared/table/interfaces/data-table-columns.interface';

@Component({
  selector: 'app-worker',
  standalone: true,
  templateUrl: './worker.component.html',
  styleUrls: [ './worker.component.scss' ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatOptionModule,
    DataTableComponent,
    DataTableComponent
  ]
})
export class WorkerComponent {

  displayedColumns: string[] = [ 'firstName', 'lastName', 'edit', 'delete' ];
  columns: DataTableColumnsInterface[] = [
    { key: 'firstName', label: 'Ime' },
    { key: 'lastName', label: 'Prezime' }
  ];

  dataSource: MatTableDataSource<WorkerResponseInterface> =
    new MatTableDataSource<WorkerResponseInterface>([]);

  searchControl: FormControl<string | WorkerResponseInterface> =
    new FormControl('', { nonNullable: true });

  filteredWorkers: WorkerResponseInterface[] = [];

  trackWorker: (w: WorkerResponseInterface) => number = (w: WorkerResponseInterface): number => w.id;

  private workerService: WorkerService = inject(WorkerService);
  private searchService: SearchService = inject(SearchService);
  private dialog: MatDialog = inject(MatDialog);
  private toastService: ToastService = inject(ToastService);

  readonly workersResource: HttpResourceRef<PageResponseInterface<WorkerInterface> | undefined> =
    this.workerService.getWorkersResource();

  private workersEffect: EffectRef = effect((): void => {
    const res: PageResponseInterface<WorkerInterface> | undefined = this.workersResource.value();
    if (!res) return;
    this.dataSource.data = res.content || [];
    this.filteredWorkers = [ ...this.dataSource.data ];
  });

  constructor() {
    this.configureFiltering();
    this.initializeSearch();
  }

  private configureFiltering(): void {
    this.dataSource.filterPredicate = (
      worker: WorkerResponseInterface,
      filter: string
    ): boolean =>
      this.getWorkerSearchText(worker).includes(filter);
  }

  private readonly getWorkerSearchText: (worker: WorkerResponseInterface) => string =
    (worker: WorkerResponseInterface): string =>
      `${ worker.firstName } ${ worker.lastName }`.toLowerCase();

  private initializeSearch(): void {
    this.searchService.setupSearch(
      this.searchControl,
      this.dataSource,
      this.getWorkerSearchText,
      filtered => this.filteredWorkers = filtered,
    );
  }

  displayWorker(worker: WorkerResponseInterface | null): string {
    return worker
      ? `${ worker.firstName } ${ worker.lastName }`
      : '';
  }

  editWorker(worker: WorkerResponseInterface): void {
    const dialogRef: MatDialogRef<WorkerDialogComponent> = this.dialog.open(WorkerDialogComponent, {
      width: '400px',
      data: worker
    });

    dialogRef.afterClosed().subscribe((result: WorkerInterface | null): void => {
      if (!result || !result.id) return;
      const request = {
        firstName: result.firstName,
        lastName: result.lastName
      };

      this.workerService.updateWorker(result.id, request).subscribe({
        next: (): void => {
          this.toastService.success('Radnik uspjesno izmijenjen');
          this.workersResource.reload();
        },

        error: err => {
          console.error('Failed to update worker', err);
          this.toastService.error('Greska prilikom izmjene radnika');
        }
      });
    });
  }

  deleteWorker(worker: WorkerResponseInterface): void {
    const dialogRef: MatDialogRef<ConfirmationDialogComponent> = this.dialog.open(ConfirmationDialogComponent, {
      width: '350px',
      data: {
        title: 'Potvrda brisanja',
        message:
          `Da li ste sigurni da želite obrisati radnika "${ worker.firstName } ${ worker.lastName }"?`
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (!confirmed) return;
      this.workerService.deleteWorker(worker.id).subscribe((): void => {
        this.toastService.success('Radnik uspjesno obrisan!');
        this.workersResource.reload();
      });
    });
  }

}
