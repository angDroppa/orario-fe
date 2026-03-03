import { HttpRequest, HttpHandlerFn, HttpEvent, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { ToastService } from '../services/toast.service';

const SUCCESS_UPDATE_ENDPOINTS = [
  '/api/permesso/richieste', // POST e PUT per permessi
];

export const globalHttpInterceptor = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const toast = inject(ToastService);

  return next(req).pipe(
    tap(event => {
      if (event instanceof HttpResponse) {
        // Mostra toast solo se è POST o PUT e l'URL è in SUCCESS_UPDATE_ENDPOINTS
        const isUpdate = (req.method === 'POST' || req.method === 'PUT') &&
                         SUCCESS_UPDATE_ENDPOINTS.some(url => req.url.includes(url));

        if (isUpdate) {
          const msg = (event.body as any)?.message || 'Operazione completata con successo';
          toast.show(msg, { classname: 'bg-success text-light', delay: 3000 });
        }
      }
    }),
    catchError(err => {
      let message = 'Errore sconosciuto';
      if (err.status === 0) message = 'Impossibile contattare il server';
      else if (err.status === 401) message = 'Non autorizzato. Controlla le credenziali';
      else if (err.status === 403) message = 'Accesso negato';
      else if (err.status >= 500) message = 'Errore server. Riprova più tardi';
      else if (err.error?.message) message = err.error.message;

      toast.show(message, { classname: 'bg-danger text-light', delay: 4000 });

      return throwError(() => err);
    })
  );
};