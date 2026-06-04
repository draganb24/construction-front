export interface OverburdenReportEntryResponseInterface {
  id: number;
  workerId: number;
  workerName: string;
  machineId: number;
  machineName: string;
  tripCount: number;
  kilometers: number;
  machineHours: string;
  fuelConsumption: number;
  tons: number;
  kmPerTone: number;
  mhPerTone: string;
  stdRange: string;
  note: string;
  startWorkTime: string;
  endWorkTime: string;
  totalWorkTime: string;
  startWorkTimeGPRS: string;
  endWorkTimeGPRS: string;
}
