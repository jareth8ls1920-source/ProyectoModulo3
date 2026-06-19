import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ReadingState } from './reading.reducer';

// Selectores para leer reactivamente la lista "Leyendo ahora" desde el store.
export const selectReadingState = createFeatureSelector<ReadingState>('reading');

export const selectReadingItems = createSelector(
  selectReadingState,
  (state) => state.items
);

export const selectReadingCount = createSelector(
  selectReadingItems,
  (items) => items.length
);
