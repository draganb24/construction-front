import { Component, inject } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { WorkerService } from '../worker/worker.service';
import { WorkerDialogComponent } from '../worker/worker-dialog/worker-dialog.component';
import { MachineDialogComponent } from '../machine/machine-dialog/machine-dialog.component';
import { MachineService } from '../machine/machine.service';
import { Router } from '@angular/router';
import { OverburdenDialogComponent } from '../report/overburden-report/overburden-dialog/overburden-dialog.component';
import { ReportService } from '../report/report.service';
import { ToastService } from '../shared/toast/toast.service';

@Component({
  selector: 'app-user-dashboard',
  imports: [
    MatCard,
    MatIconModule

  ],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.scss'
})
export class UserDashboardComponent {

  private dialog: MatDialog = inject(MatDialog);
  private workerService: WorkerService = inject(WorkerService);
  private machineService: MachineService = inject(MachineService);
  private reportService: ReportService = inject(ReportService);
  private toastService: ToastService = inject(ToastService);
  private router: Router = inject(Router);

  addWorker(): void {
    const dialogRef: MatDialogRef<WorkerDialogComponent, any> = this.dialog.open(WorkerDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.workerService.addWorker(result).subscribe({
          next: (): void => {
            console.log('Radnik uspjesno dodan');
            this.toastService.success('Radnik uspjesno dodan');
            this.router.navigate([ '/user/workers' ]);
          },
          error: (err: any): void => {
            console.error('Greska prilikom dodavanja radnika:', err);
            this.toastService.error('Greška prilikom dodavanja radnika');
          }
        });
      }
    });
  }

  addMachine(): void {
    const dialogRef: MatDialogRef<MachineDialogComponent, any> = this.dialog.open(MachineDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.machineService.addMachine(result).subscribe({
          next: (): void => {
            console.log('Masina uspjesno dodana');
            this.toastService.success('Masina uspjesno dodana');
            this.router.navigate([ '/user/machines' ]);
          },
          error: (err: any): void => {
            console.error('Greska prilikom dodavanja masine:', err);
            this.toastService.error('Greška prilikom dodavanja masine');
          }
        });
      }
    });

  }

  createOverburdenReport(): void {
    const dialogRef: MatDialogRef<OverburdenDialogComponent, any> = this.dialog.open(OverburdenDialogComponent, {
      width: '900px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.reportService.createOverburdenReport(result).subscribe({
          next: (): void => {
            console.log('Otkrivka uspjesno kreirana');
            this.toastService.success('Otkrivka uspjesno kreirana');
          },
          error: (err: any): void => {
            console.error('Greska prilikom kreiranja otkrivke:', err);
            this.toastService.error('Greška prilikom kreiranja otkrivke');
          }
        });
      }
    });
  }
}
