import { createReducer, on } from '@ngrx/store';
import { Book } from '../../core/models/book.model';
import { readNow, removeReading, clearReading } from './reading.actions';

// Estado de la seccion "Leyendo ahora" dentro del store de Redux.
export interface ReadingState {
  items: Book[];
}

export const initialReadingState: ReadingState = {
  items: []
};

export const readingReducer = createReducer(
  initialReadingState,

  // Agrega el libro si aun no esta en la lista (evita duplicados).
  on(readNow, (state, { book }) =>
    state.items.some((b) => b.id === book.id)
      ? state
      : { ...state, items: [...state.items, book] }
  ),

  on(removeReading, (state, { id }) => ({
    ...state,
    items: state.items.filter((b) => b.id !== id)
  })),

  on(clearReading, (state) => ({ ...state, items: [] }))
);
