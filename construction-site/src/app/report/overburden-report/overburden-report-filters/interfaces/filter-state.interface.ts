import { WorkerResponseInterface } from '../../../../worker/interfaces/worker-response.interface';
import { MachineResponseInterface } from '../../../../machine/interfaces/machine-response.interface';

export interface FilterStateInterface {
  workerInput: string;
  machineInput: string;
  worker: WorkerResponseInterface | null;
  machine: MachineResponseInterface | null;
}
