import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';

import { Book } from '../../core/models/book.model';
import { FavoritesService } from '../../core/services/favorites.service';
import { readNow } from '../../store/reading/reading.actions';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent {
  private favorites = inject(FavoritesService);
  private store = inject(Store);

  // Lista de favoritos (persistida en LocalStorage por el service).
  favorites$ = this.favorites.favorites$;

  // "Leer ahora": despacha una action al store de Redux.
  readNow(book: Book): void {
    this.store.dispatch(readNow({ book }));
  }

  remove(book: Book): void {
    this.favorites.toggle(book);
  }
}
