import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Book } from '../../core/models/book.model';
import { BooksService } from '../../core/services/books.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { selectReadingItems } from '../../store/reading/reading.selectors';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  term = '';
  loading = false;
  error = '';
  books: Book[] = [];

  // Lista "Leyendo ahora" leida reactivamente desde el store de Redux.
  reading$: Observable<Book[]>;

  constructor(
    private booksService: BooksService,
    private favorites: FavoritesService,
    private store: Store
  ) {
    this.reading$ = this.store.select(selectReadingItems);
  }

  ngOnInit(): void {
    this.search();
  }

  // El componente NO hace HTTP: delega en BooksService.
  search(): void {
    this.loading = true;
    this.error = '';
    this.booksService.search(this.term).subscribe({
      next: (books) => {
        this.books = books;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo conectar con el webservice. Verifica que el backend este corriendo.';
        this.books = [];
        this.loading = false;
      }
    });
  }

  toggleFavorite(book: Book): void {
    this.favorites.toggle(book);
  }

  isFavorite(id: number): boolean {
    return this.favorites.isFavorite(id);
  }
}
