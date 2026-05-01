import { OverburdenReportEntryResponseInterface } from './overburden-report-entry-response.interface';

export interface OverburdenReportResponseInterface {
  id: number;
  reportDate: string;
  description: string;
  note: string;
  entries: OverburdenReportEntryResponseInterface[];
}
