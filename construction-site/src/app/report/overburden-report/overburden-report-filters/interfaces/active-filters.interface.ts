import { WorkerResponseInterface } from '../../../../worker/interfaces/worker-response.interface';
import { MachineResponseInterface } from '../../../../machine/interfaces/machine-response.interface';

export interface ActiveFiltersInterface {
  worker: WorkerResponseInterface | null;
  machine: MachineResponseInterface | null;
  start: Date | null;
  end: Date | null;
  hasAny: WorkerResponseInterface | MachineResponseInterface | Date | null;
}
