import {
  Component,
  signal,
  WritableSignal,
  computed,
  ChangeDetectionStrategy,
  Signal,
  inject
} from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { OverburdenReportResponseInterface } from './interfaces/overburden-report-response.interface';
import { ReportService } from '../report.service';
import { CommonModule, DatePipe } from '@angular/common';
import { OverburdenReportEntryComponent } from './overburden-report-entry/overburden-report-entry.component';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelDescription,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import { MatPaginatorModule } from '@angular/material/paginator';
import { PageResponseInterface } from '../../shared/interfaces/page-response.interface';
import { OverburdenReportEntryResponseInterface } from './interfaces/overburden-report-entry-response.interface';
import { OverburdenReportDailyTotalsInterface } from './interfaces/overburden-report-daily-totals.interface';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { OverburdenReportFiltersComponent } from './overburden-report-filters/overburden-report-filters.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { MatIcon } from '@angular/material/icon';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { OverburdenDialogComponent } from './overburden-dialog/overburden-dialog.component';
import { ToastService } from '../../shared/toast/toast.service';
import { HttpResourceRef } from '@angular/common/http';
import { FiltersQueryInterface } from './overburden-report-filters/interfaces/filters-query.interface';
import { roundUp2 } from '../../shared/utils/number.util';

@Component({
  selector: 'app-overburden-report',
  templateUrl: './overburden-report.component.html',
  styleUrls: [ './overburden-report.component.scss' ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ DatePipe ],
  imports: [
    OverburdenReportEntryComponent,
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelTitle,
    MatExpansionPanelHeader,
    MatExpansionPanelDescription,
    MatPaginatorModule,
    CommonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    OverburdenReportFiltersComponent,
    EmptyStateComponent,
    MatIcon
  ]
})
export class OverburdenReportComponent {

  readonly pageIndex: WritableSignal<number> = signal(0);
  readonly pageSize: WritableSignal<number> = signal(10);
  readonly pageSizeOptions: number[] = [ 5, 10, 20 ];

  readonly startDate: WritableSignal<Date | null> = signal<Date | null>(null);
  readonly endDate: WritableSignal<Date | null> = signal<Date | null>(null);

  readonly workerId: WritableSignal<number | null> = signal<number | null>(null);
  readonly machineId: WritableSignal<number | null> = signal<number | null>(null);

  private reportService: ReportService = inject(ReportService);
  private toastService: ToastService = inject(ToastService);
  private datePipe: DatePipe = inject(DatePipe);
  private dialog: MatDialog = inject(MatDialog);

  readonly totalsConfig = [
    { label: 'Tura', key: 'trips' },
    { label: 'Kilometara', key: 'kilometers' },
    { label: 'mh', key: 'machineHours' },
    { label: 'Utrošnja goriva', key: 'fuelConsumption' },
    { label: 'km/t', key: 'kmPerTone' },
    { label: 'mh/t', key: 'mhPerTone' }
  ] as const;

  readonly reportsResource: HttpResourceRef<PageResponseInterface<OverburdenReportResponseInterface> | undefined> =
    this.reportService.getOverburdenReportsResource(
    this.pageIndex,
    this.pageSize,
    (): string | null => this.formatDate(this.startDate()),
    (): string | null => this.formatDate(this.endDate()),
    this.machineId,
    this.workerId
  );

  readonly overburdenReports: Signal<PageResponseInterface<OverburdenReportResponseInterface> | undefined> = computed(():
    PageResponseInterface<OverburdenReportResponseInterface> | undefined =>
    this.reportsResource.value()
  );

  readonly totalElements: Signal<number> = computed(
    (): number => this.reportsResource.value()?.totalElements ?? 0
  );

  readonly reportTotals: Signal<Map<number, OverburdenReportDailyTotalsInterface>> = computed(():
  Map<number, OverburdenReportDailyTotalsInterface> => {
    const page: PageResponseInterface<OverburdenReportResponseInterface> | undefined = this.reportsResource.value();
    if (!page) return new Map<number, OverburdenReportDailyTotalsInterface>();
    const totalsMap = new Map<number, OverburdenReportDailyTotalsInterface>();

    for (const report of page.content) {
      const totals: OverburdenReportDailyTotalsInterface = report.entries.reduce(
        (acc: OverburdenReportDailyTotalsInterface, e: OverburdenReportEntryResponseInterface):
        OverburdenReportDailyTotalsInterface => {

          acc.trips += e.tripCount || 0;
          acc.kilometers += e.kilometers || 0;
          const machineHours: number = Number(e.machineHours) || 0;
          const tons: number = Number(e.tons) || 0;
          acc.machineHours = roundUp2(acc.machineHours + roundUp2(machineHours));
          acc.fuelConsumption += e.fuelConsumption || 0;
          acc.kmPerTone = roundUp2(acc.kmPerTone + roundUp2(e.kmPerTone || 0));
          acc.mhPerTone = roundUp2(acc.mhPerTone + (tons > 0 ? roundUp2(machineHours / tons) : 0));

          return acc;
        },
        {
          trips: 0,
          kilometers: 0,
          machineHours: 0,
          fuelConsumption: 0,
          kmPerTone: 0,
          mhPerTone: 0
        }
      );

      totalsMap.set(report.id, totals);
    }

    return totalsMap;
  });

  private formatDate(date: Date | null): string | null {
    if (!date) return null;
    return this.datePipe.transform(date, 'yyyy-MM-dd');
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  onFiltersChange(filters: FiltersQueryInterface): void {
    this.workerId.set(filters.workerId);
    this.machineId.set(filters.machineId);
    this.startDate.set(filters.startDate);
    this.endDate.set(filters.endDate);
  }

  onEditClick(event: MouseEvent, report: OverburdenReportResponseInterface): void {
    event.stopPropagation();
    this.editOverburdenReport(report);
  }

  editOverburdenReport(report: OverburdenReportResponseInterface): void {
    const dialogRef: MatDialogRef<OverburdenDialogComponent> = this.dialog.open(OverburdenDialogComponent, {
      width: '900px',
      data: report
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;
      this.reportService.updateOverburdenReport(report.id, result).subscribe({
        next: (): void => {
          this.toastService.success('Izvještaj uspješno izmijenjen');
          this.reportsResource.reload();
        },
        error: err => {
          console.error(err);
          this.toastService.error('Greška prilikom izmjene izvještaja');
        }
      });
    });
  }
}
