import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SettingsService } from '../../core/services/settings.service';
import { AppSettings } from '../../core/config/app-settings';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  private settings = inject(SettingsService);

  // Valor leido desde LocalStorage a traves del service.
  username = this.settings.getUsername();
  saved = false;

  // Exponemos la configuracion (incluida la URL de Ngrok) para mostrarla.
  appSettings = AppSettings;

  // Persiste el nombre de usuario con LocalStorage.
  save(): void {
    this.settings.setUsername(this.username);
    this.username = this.settings.getUsername();
    this.saved = true;
    setTimeout(() => (this.saved = false), 2500);
  }
}
