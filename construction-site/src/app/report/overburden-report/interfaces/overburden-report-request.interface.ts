import { OverburdenReportEntryResponseInterface } from './overburden-report-entry-response.interface';

export interface OverburdenReportRequestInterface {
  reportDate: string;
  description: string;
  note: string;
  entries: OverburdenReportEntryResponseInterface[];
}
