import { Injectable } from '@angular/core';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { PageResponseInterface } from '../shared/interfaces/page-response.interface';
import { MachineRequestInterface } from './interfaces/machine-request.interface';
import { MachineInterface } from './interfaces/machine.interface';
import { MachineResponseInterface } from './interfaces/machine-response.interface';

@Injectable({
  providedIn: 'root'
})
export class MachineService {

  private MACHINES_URL: string = environment.api.machines;

  constructor(private http: HttpClient) {}

  addMachine(machineRequest: MachineRequestInterface): Observable<Object> {
    return this.http.post(this.MACHINES_URL, machineRequest);
  }

  getMachinesResource(): HttpResourceRef<PageResponseInterface<MachineInterface> | undefined> {
    return httpResource<PageResponseInterface<MachineInterface>>(
      (): string => this.MACHINES_URL
    );
  }

  updateMachine(id: number,
               machineRequest: MachineRequestInterface): Observable<MachineResponseInterface> {
    return this.http.put<MachineResponseInterface>(
      `${this.MACHINES_URL}/${id}`,
      machineRequest
    );
  }

  deleteMachine(id: number): Observable<void> {
    return this.http.delete<void>(`${this.MACHINES_URL}/${id}`);
  }

}
