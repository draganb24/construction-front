import { Injectable, signal, WritableSignal } from '@angular/core';
import { ToastInterface } from './interfaces/toast.interface';
import { ToastType } from '../../report/overburden-report/enums/toast-type.enum';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  toasts: WritableSignal<ToastInterface[]> = signal<ToastInterface[]>([]);
  private counter: number = 0;

  show(type: ToastInterface['type'], message: string): void {
    const toast: ToastInterface = {
      id: this.counter++,
      type,
      message
    };

    this.toasts.update(t => [...t, toast]);

    // Auto-remove after 3 seconds
    setTimeout((): void => this.remove(toast.id), 3000);
  }

  success(message: string): void {
    this.show(ToastType.Success, message);
  }

  error(message: string): void {
    this.show(ToastType.Error, message);
  }

  info(message: string): void {
    this.show(ToastType.Info, message);
  }

  warning(message: string): void {
    this.show(ToastType.Warning, message);
  }

  remove(id: number): void {
    this.toasts.update(t => t.filter(x => x.id !== id));
  }
}
