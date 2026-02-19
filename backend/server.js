import express from 'express';
import cors from 'cors';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const app = express();
app.use(cors());
app.use(express.json());

// Carregar dados estáticos
let biblia = [];
let cantorCristao = [];
let livrosMeta = [];

try {
  console.log('Carregando dados da Bíblia e Cantor Cristão...');
  biblia = require('./data/biblia_nvi.json');
  cantorCristao = require('./data/cantor_cristao.json');
  console.log(`Dados carregados: ${biblia.length} livros, ${cantorCristao.length} hinos.`);
  
  // Pre-processamento de metadados da Bíblia
  livrosMeta = biblia.map((book, index) => ({
    id_livro: index + 1,
    nome: book.name,
    abbrev: book.abbrev,
    testamento: index < 39 ? 'VT' : 'NT',
    capitulos: book.chapters.length
  }));
  
} catch (error) {
  console.error('ERRO FATAL ao carregar JSONs:', error);
  // Fallback vazio
  biblia = [];
  cantorCristao = [];
}

// --- ROTAS ---

// Health Check
app.get('/', (req, res) => {
  res.send('API Bíblia e Cantor Cristão Online (JSON Mode)');
});

// --- BÍBLIA ---

app.get('/api/livros', (req, res) => {
  res.json(livrosMeta);
});

app.get('/api/versiculos/buscar', (req, res) => {
  const q = req.query.q ? req.query.q.toLowerCase() : '';
  if (!q || q.length < 3) return res.json([]);

  const results = [];
  const limit = 50;
  
  // Busca linear otimizada
  outerLoop:
  for (let i = 0; i < biblia.length; i++) {
    const book = biblia[i];
    for (let c = 0; c < book.chapters.length; c++) {
      const chapter = book.chapters[c];
      for (let v = 0; v < chapter.length; v++) {
        if (chapter[v].toLowerCase().includes(q)) {
          results.push({
            id_livro: i + 1,
            livro_nome: book.name,
            abbrev: book.abbrev,
            capitulo: c + 1,
            versiculo: v + 1,
            texto: chapter[v]
          });
          
          if (results.length >= limit) break outerLoop;
        }
      }
    }
  }
  
  res.json(results);
});

app.get('/api/versiculos/aleatorio', (req, res) => {
  // Apenas Novo Testamento (index 39 a 65)
  const ntStartIndex = 39;
  const ntBooksCount = biblia.length - ntStartIndex;
  
  if (ntBooksCount <= 0) return res.status(500).json({ error: 'Dados incompletos' });

  const randomOffset = Math.floor(Math.random() * ntBooksCount);
  const bookIndex = ntStartIndex + randomOffset;
  const book = biblia[bookIndex];

  if (!book || !book.chapters) return res.status(500).json({ error: 'Livro inválido' });

  const randomChapterIndex = Math.floor(Math.random() * book.chapters.length);
  const chapter = book.chapters[randomChapterIndex];
  
  if (!chapter || chapter.length === 0) return res.status(500).json({ error: 'Capítulo vazio' });

  const randomVerseIndex = Math.floor(Math.random() * chapter.length);
  const text = chapter[randomVerseIndex];
  
  res.json({
    id_livro: bookIndex + 1,
    livro_nome: book.name,
    abbrev: book.abbrev,
    capitulo: randomChapterIndex + 1,
    versiculo: randomVerseIndex + 1,
    texto: text
  });
});

app.get('/api/versiculos/:id_livro/:capitulo', (req, res) => {
  const id_livro = parseInt(req.params.id_livro);
  const capitulo = parseInt(req.params.capitulo);

  if (isNaN(id_livro) || id_livro < 1 || id_livro > biblia.length) {
    return res.status(404).json({ error: 'Livro não encontrado' });
  }

  const book = biblia[id_livro - 1];
  if (isNaN(capitulo) || capitulo < 1 || capitulo > book.chapters.length) {
    return res.status(404).json({ error: 'Capítulo não encontrado' });
  }

  const verses = book.chapters[capitulo - 1].map((texto, index) => ({
    id_livro,
    capitulo,
    versiculo: index + 1,
    texto
  }));

  res.json(verses);
});

// --- CANTOR CRISTÃO ---

app.get('/api/hinos/buscar', (req, res) => {
  const q = req.query.q ? req.query.q.toLowerCase() : '';
  if (!q) return res.json([]);

  const results = cantorCristao.filter(h => 
    h.id.toString() === q ||
    h.title.toLowerCase().includes(q) || 
    h.lyrics.toLowerCase().includes(q)
  ).slice(0, 50).map(h => ({
    id: h.id,
    numero: h.id,
    titulo: h.title,
    hino: h.lyrics
  }));

  res.json(results);
});

app.get('/api/hinos/aleatorio', (req, res) => {
  if (cantorCristao.length === 0) return res.status(500).json({ error: 'Hinos vazios' });
  const h = cantorCristao[Math.floor(Math.random() * cantorCristao.length)];
  res.json({
    id: h.id,
    numero: h.id,
    titulo: h.title,
    hino: h.lyrics
  });
});

app.get('/api/hinos', (req, res) => {
  res.json(cantorCristao.map(h => ({
    id: h.id,
    numero: h.id,
    titulo: h.title
  })));
});

app.get('/api/hinos/:numero', (req, res) => {
  const numero = parseInt(req.params.numero);
  const hino = cantorCristao.find(h => h.id === numero);
  
  if (hino) {
    res.json({
      id: hino.id,
      numero: hino.id,
      titulo: hino.title,
      hino: hino.lyrics,
      rodape: '' 
    });
  } else {
    res.status(404).json({ error: 'Hino não encontrado' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
