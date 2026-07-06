import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Component } from '@angular/core';

@Component({
  selector: 'app-loading-dialog',
  template: `<div style="padding: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
              <mat-spinner diameter="40"></mat-spinner>
              <p style="margin-top: 16px;">Loading...</p>
             </div>`,
  standalone: true,
  imports: [MatProgressSpinnerModule]
})
export class LoadingDialogComponent {}

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private activeRequests = 0;
  private dialogRef: MatDialogRef<LoadingDialogComponent> | null = null;

  constructor(private dialog: MatDialog) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (this.activeRequests === 0) {
      // Use setTimeout to avoid ExpressionChangedAfterItHasBeenCheckedError
      setTimeout(() => {
        if (this.activeRequests > 0 && !this.dialogRef) {
           this.dialogRef = this.dialog.open(LoadingDialogComponent, { disableClose: true, panelClass: 'transparent-dialog' });
        }
      });
    }
    this.activeRequests++;

    return next.handle(request).pipe(
      finalize(() => {
        this.activeRequests--;
        if (this.activeRequests === 0 && this.dialogRef) {
          this.dialogRef.close();
          this.dialogRef = null;
        }
      })
    );
  }
}
