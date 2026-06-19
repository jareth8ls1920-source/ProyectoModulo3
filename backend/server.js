// Webservice Express para el Proyecto Modulo 3
// Expone un endpoint GET con filtrado por querystring.
const express = require('express');
const cors = require('cors');
const books = require('./data/books');

const app = express();
const PORT = process.env.PORT || 3000;

// Permite que la app Angular (otro origen) consuma el API.
app.use(cors());
app.use(express.json());

// Endpoint raiz para verificar que el servicio esta arriba.
app.get('/', (req, res) => {
  res.json({
    service: 'Proyecto Modulo 3 - Webservice de libros',
    status: 'ok',
    endpoints: ['/api/books?q=texto']
  });
});

// GET /api/books?q=texto
// Filtra por titulo, autor o genero usando el querystring "q".
app.get('/api/books', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase();

  let result = books;
  if (q) {
    result = books.filter((book) =>
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.genre.toLowerCase().includes(q)
    );
  }

  res.json({
    query: q,
    count: result.length,
    results: result
  });
});

app.listen(PORT, () => {
  console.log(`Webservice escuchando en http://localhost:${PORT}`);
  console.log(`Prueba: http://localhost:${PORT}/api/books?q=marquez`);
});
