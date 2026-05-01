import { ToastType } from '../../../report/overburden-report/enums/toast-type.enum';

export interface ToastInterface {
  id: number;
  type: ToastType;
  message: string;
}
