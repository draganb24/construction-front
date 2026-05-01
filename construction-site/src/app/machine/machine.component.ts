import { Component, effect, EffectRef, inject, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MachineResponseInterface } from './interfaces/machine-response.interface';
import { MachineService } from './machine.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatOptionModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { SearchService } from '../shared/search.service';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MachineDialogComponent } from './machine-dialog/machine-dialog.component';
import { MachineInterface } from './interfaces/machine.interface';
import { ToastService } from '../shared/toast/toast.service';
import { ConfirmationDialogComponent } from '../shared/confirmation-dialog/confirmation-dialog.component';
import { HttpResourceRef } from '@angular/common/http';
import { PageResponseInterface } from '../shared/interfaces/page-response.interface';
import { DataTableComponent } from '../shared/table/data-table.component';
import { DataTableColumnsInterface } from '../shared/table/interfaces/data-table-columns.interface';


@Component({
  selector: 'app-machine',
  templateUrl: './machine.component.html',
  styleUrls: [ './machine.component.scss' ],
  standalone: true,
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
export class MachineComponent implements OnInit {

  displayedColumns: string[] = [ 'name', 'edit', 'delete' ];
  columns: DataTableColumnsInterface[] = [ { key: 'name', label: 'Ime' } ];
  dataSource: MatTableDataSource<MachineResponseInterface> = new MatTableDataSource<MachineResponseInterface>([]);
  searchControl: FormControl<string | MachineResponseInterface> = new FormControl<string | MachineResponseInterface>(
    '',
    { nonNullable: true }
  );
  filteredMachines: MachineResponseInterface[] = [];

  trackMachine: (m: MachineInterface) => number = (m: MachineResponseInterface): number => m.id;

  private machineService: MachineService = inject(MachineService);
  private searchService: SearchService = inject(SearchService);
  private toastService: ToastService = inject(ToastService);
  private dialog: MatDialog = inject(MatDialog);

  readonly machinesResource: HttpResourceRef<PageResponseInterface<MachineInterface> | undefined> =
    this.machineService.getMachinesResource();

  private machinesEffect: EffectRef = effect((): void => {
    const response: PageResponseInterface<MachineInterface> | undefined = this.machinesResource.value();
    if (!response) return;
    this.dataSource.data = response.content;
    this.filteredMachines = [ ...response.content ];
  });


  ngOnInit(): void {
    this.configureFiltering();
    this.initializeSearch();
  }

  private configureFiltering(): void {
    this.dataSource.filterPredicate = (
      machine: MachineResponseInterface,
      filter: string
    ): boolean =>
      this.getMachineSearchText(machine).includes(filter);
  }

  private readonly getMachineSearchText: (machine: MachineResponseInterface) => string = (
    machine: MachineResponseInterface
  ): string => machine.name.toLowerCase();

  private initializeSearch(): void {
    this.searchService.setupSearch(
      this.searchControl,
      this.dataSource,
      this.getMachineSearchText,
      filtered => this.filteredMachines = filtered,
    );
  }

  displayMachine(machine: MachineResponseInterface | null): string {
    return machine ? machine.name : '';
  }

  editMachine(machine: MachineResponseInterface): void {
    const dialogRef: any = this.dialog.open(MachineDialogComponent, {
      width: '400px',
      data: machine
    });

    dialogRef.afterClosed().subscribe((result: MachineInterface | null): void => {
      if (!result || !result.id) return;

      const request = {
        name: result.name
      };

      this.machineService.updateMachine(result.id, request).subscribe({
        next: (): void => {
          this.toastService.success('Masina uspjesno izmijenjena');
          this.machinesResource.reload();
        },
        error: err => {
          console.error('Failed to update machine', err);
          this.toastService.error('Greska prilikom izmjene masine');
        }
      });
    });
  }

  deleteMachine(machine: MachineResponseInterface): void {
    const dialogRef: MatDialogRef<ConfirmationDialogComponent> = this.dialog.open(ConfirmationDialogComponent, {
      width: '350px',
      data: {
        title: 'Potvrda brisanja',
        message: `Da li ste sigurni da želite obrisati mašinu "${ machine.name }"?`,
        confirmText: 'Obriši',
        cancelText: 'Nazad'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (!confirmed) return;
      this.machineService.deleteMachine(machine.id).subscribe((): void => {
        this.toastService.success('Masina uspjesno obrisana!');
        this.machinesResource.reload();
      });
    });
  }

}
