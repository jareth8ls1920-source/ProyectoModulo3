// Modelo de un libro devuelto por el webservice.
export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  year: number;
  cover: string;
}

// Respuesta del endpoint GET /api/books
export interface BooksResponse {
  query: string;
  count: number;
  results: Book[];
}
