import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private messageSubject = new BehaviorSubject<string>('');
  message$ = this.messageSubject.asObservable();

  setMessage(message: string): void {
    this.messageSubject.next(message);
  }

  clearMessage(): void {
    this.messageSubject.next('');
  }
}
