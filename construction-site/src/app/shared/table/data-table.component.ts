import {
  Component,
  ViewChild,
  AfterViewInit, input, InputSignal, output, OutputEmitterRef
} from '@angular/core';

import {
  MatCell,
  MatCellDef,
  MatColumnDef, MatHeaderCell,
  MatHeaderCellDef, MatHeaderRow,
  MatHeaderRowDef, MatRow, MatRowDef,
  MatTable,
  MatTableDataSource
} from '@angular/material/table';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatIcon } from '@angular/material/icon';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatOptionModule } from '@angular/material/core';
import { DataTableColumnsInterface } from './interfaces/data-table-columns.interface';

@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: [ './data-table.component.scss' ],
  standalone: true,
  imports: [
    ReactiveFormsModule,

    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatOptionModule,

    MatTable,
    MatColumnDef,
    MatHeaderCell,
    MatCellDef,
    MatHeaderCellDef,
    MatHeaderRowDef,
    MatRowDef,
    MatPaginator,
    MatHeaderRow,
    MatRow,
    MatCell,
    MatSort,

    MatIcon,
    EmptyStateComponent
  ]
})
export class DataTableComponent<T> implements AfterViewInit {

  dataSource: InputSignal<MatTableDataSource<T>> = input.required<MatTableDataSource<T>>();
  columns: InputSignal<DataTableColumnsInterface[]> = input<DataTableColumnsInterface[]>([]);
  displayedColumns: InputSignal<string[]> = input<string[]>([]);

  searchControl: InputSignal<FormControl<any>> = input.required<FormControl>();

  autocompleteOptions: InputSignal<T[]> = input<T[]>([]);
  displayFn: InputSignal<(item: T | null) => string> = input.required<(item: T | null) => string>();

  emptyTitle: InputSignal<string> = input<string>('');
  emptyDescription: InputSignal<string> = input<string>('');

  edit: OutputEmitterRef<T> = output<T>();
  delete: OutputEmitterRef<T> = output<T>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  trackByFn = input<(item: T) => unknown>((item) => item);

  ngAfterViewInit(): void {
    this.dataSource().paginator = this.paginator;
    this.dataSource().sort = this.sort;
  }
}
