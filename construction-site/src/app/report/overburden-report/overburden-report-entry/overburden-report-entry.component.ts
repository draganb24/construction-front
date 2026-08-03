import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';
import { OverburdenReportEntryResponseInterface } from '../interfaces/overburden-report-entry-response.interface';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable
} from '@angular/material/table';
import { ColumnKey } from './column-key';
import { roundUp2 } from '../../../shared/utils/number.util';

@Component({
  selector: 'app-overburden-report-entry',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './overburden-report-entry.component.html',
  styleUrls: [ './overburden-report-entry.component.scss' ],
  imports: [
    MatTable,
    MatHeaderCellDef,
    MatCellDef,
    MatHeaderRowDef,
    MatRowDef,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow
  ]
})
export class OverburdenReportEntryComponent {

  entries: InputSignal<OverburdenReportEntryResponseInterface[]> = input<OverburdenReportEntryResponseInterface[]>([]);

  readonly columnConfig: { key: ColumnKey; label: string }[] = [
    { key: 'workerName', label: 'Radnik' },
    { key: 'machineName', label: 'Mašina' },
    { key: 'tripCount', label: 'Broj tura' },
    { key: 'kilometers', label: 'km' },
    { key: 'machineHours', label: 'mh' },
    { key: 'fuelConsumption', label: 'Utrošnja goriva (L)' },
    { key: 'kmPerTone', label: 'km/t' },
    { key: 'mhPerTone', label: 'mh/t' },
    { key: 'stdRange', label: 'S.T.D.' },
    { key: 'note', label: 'Napomena' },
    { key: 'startWorkTime', label: 'Početak radnog vremena' },
    { key: 'endWorkTime', label: 'Kraj radnog vremena' },
    { key: 'totalWorkTime', label: 'Ukupno radno vrijeme (h)' },
    { key: 'startWorkTimeGPRS', label: 'Vrijeme paljenja mašine' },
    { key: 'endWorkTimeGPRS', label: 'Vrijeme gašenja mašine' }
  ];

  displayedColumns = this.columnConfig.map(c => c.key);

  displayValue(element: OverburdenReportEntryResponseInterface, key: ColumnKey): string | number {
    if (key === 'machineHours' || key === 'kmPerTone' || key === 'mhPerTone') {
      return roundUp2(Number(element[key]) || 0);
    }
    return element[key];
  }
}
