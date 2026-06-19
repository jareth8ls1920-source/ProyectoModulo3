import { createAction, props } from '@ngrx/store';
import { Book } from '../../core/models/book.model';

// Action que se despacha al hacer clic en "Leer ahora" desde favoritos.
export const readNow = createAction(
  '[Favoritos] Leer ahora',
  props<{ book: Book }>()
);

// Action para quitar un libro de la lista "Leyendo ahora".
export const removeReading = createAction(
  '[Leyendo] Quitar',
  props<{ id: number }>()
);

// Action para vaciar la lista "Leyendo ahora".
export const clearReading = createAction('[Leyendo] Limpiar');
