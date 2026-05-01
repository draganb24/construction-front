import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { SpinnerService } from './spinner.service';
import { finalize } from 'rxjs';

export const LoadingInterceptor: HttpInterceptorFn = (req, next) => {
  const spinner: SpinnerService = inject(SpinnerService);

  spinner.show();

  return next(req).pipe(
    finalize((): void => spinner.hide())
  );
};
