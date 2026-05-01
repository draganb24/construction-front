import { inject, Injectable } from '@angular/core';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { OverburdenReportResponseInterface } from './overburden-report/interfaces/overburden-report-response.interface';
import { PageResponseInterface } from '../shared/interfaces/page-response.interface';
import { OverburdenReportRequestInterface } from './overburden-report/interfaces/overburden-report-request.interface';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private http: HttpClient = inject(HttpClient);

  private readonly OVERBURDEN_REPORTS_URL: string = `${ environment.api.overburdenReports }`;

  getOverburdenReportsResource(
    page: () => number,
    size: () => number,
    startDate: () => string | null,
    endDate: () => string | null,
    machineId: () => number | null,
    workerId: () => number | null
  ): HttpResourceRef<PageResponseInterface<OverburdenReportResponseInterface> | undefined> {
    return httpResource<PageResponseInterface<OverburdenReportResponseInterface>>((): string => {
      const params = new URLSearchParams({
        page: page().toString(),
        size: size().toString()
      });

      if (startDate()) params.set('startDate', startDate()!);
      if (endDate()) params.set('endDate', endDate()!);
      if (machineId()) params.set('machineId', machineId()!.toString());
      if (workerId()) params.set('workerId', workerId()!.toString());

      return `${ this.OVERBURDEN_REPORTS_URL }?${ params.toString() }`;
    });
  }

  createOverburdenReport(payload: any): Observable<Object> {
    return this.http.post(`${ this.OVERBURDEN_REPORTS_URL }`, payload);
  }

  updateOverburdenReport(id: number,
                         overburdenReportRequest: OverburdenReportRequestInterface):
    Observable<OverburdenReportResponseInterface> {
    return this.http.put<OverburdenReportResponseInterface>(
      `${ this.OVERBURDEN_REPORTS_URL }/${ id }`,
      overburdenReportRequest
    );
  }

}

