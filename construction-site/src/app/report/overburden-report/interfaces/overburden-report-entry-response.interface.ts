export interface OverburdenReportEntryResponseInterface {
  id: number;
  workerId: number;
  workerName: string;
  machineId: number;
  machineName: string;
  tripCount: number;
  kilometers: number;
  machineHours: number;
  fuelConsumption: number;
  tons: number;
  kmPerTone: number;
  mhPerTone: number;
  stdRange: string;
  note: string;
  startWorkTime: string;
  endWorkTime: string;
  totalWorkTime: string;
  startWorkTimeGPRS: string;
  endWorkTimeGPRS: string;
}
