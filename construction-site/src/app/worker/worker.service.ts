import { Injectable } from '@angular/core';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { WorkerRequestInterface } from './interfaces/worker-request.interface';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { WorkerResponseInterface } from './interfaces/worker-response.interface';
import { PageResponseInterface } from '../shared/interfaces/page-response.interface';
import { WorkerInterface } from './interfaces/worker.interface';

@Injectable({
  providedIn: 'root'
})
export class WorkerService {

  private WORKERS_URL: string = environment.api.workers;

  constructor(private http: HttpClient) {}

  addWorker(workerRequest: WorkerRequestInterface): Observable<Object> {
    return this.http.post(this.WORKERS_URL, workerRequest);
  }

  getWorkersResource(): HttpResourceRef<PageResponseInterface<WorkerInterface> | undefined> {
    return httpResource<PageResponseInterface<WorkerInterface>>(
      (): string => this.WORKERS_URL
    );
  }

  updateWorker(id: number,
               workerRequest: WorkerRequestInterface): Observable<WorkerResponseInterface> {
    return this.http.put<WorkerResponseInterface>(
      `${this.WORKERS_URL}/${id}`,
      workerRequest
    );
  }

  deleteWorker(id: number): Observable<void> {
    return this.http.delete<void>(`${this.WORKERS_URL}/${id}`);
  }
}
