import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// Clave de almacenamiento en LocalStorage.
const STORAGE_KEY = 'pm3_username';
const DEFAULT_USERNAME = 'Invitado';

// Service que lee y persiste el nombre de usuario usando LocalStorage,
// de manera que el dato sobrevive al recargar la aplicacion.
@Injectable({ providedIn: 'root' })
export class SettingsService {
  private usernameSubject = new BehaviorSubject<string>(this.read());

  // Stream observable para que los componentes reaccionen a los cambios.
  username$ = this.usernameSubject.asObservable();

  private read(): string {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_USERNAME;
  }

  getUsername(): string {
    return this.usernameSubject.value;
  }

  setUsername(name: string): void {
    const value = (name || '').trim() || DEFAULT_USERNAME;
    localStorage.setItem(STORAGE_KEY, value);
    this.usernameSubject.next(value);
  }
}
