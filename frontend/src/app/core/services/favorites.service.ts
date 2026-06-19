import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Book } from '../models/book.model';

const STORAGE_KEY = 'pm3_favorites';

// Service que administra los libros marcados como favoritos.
// Persiste la lista en LocalStorage y la expone como observable.
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private favoritesSubject = new BehaviorSubject<Book[]>(this.read());
  favorites$ = this.favoritesSubject.asObservable();

  private read(): Book[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  private persist(books: Book[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    this.favoritesSubject.next(books);
  }

  getFavorites(): Book[] {
    return this.favoritesSubject.value;
  }

  isFavorite(id: number): boolean {
    return this.favoritesSubject.value.some((book) => book.id === id);
  }

  // Agrega o quita un libro de favoritos (toggle del icono).
  toggle(book: Book): void {
    const current = this.favoritesSubject.value;
    if (this.isFavorite(book.id)) {
      this.persist(current.filter((b) => b.id !== book.id));
    } else {
      this.persist([...current, book]);
    }
  }
}
