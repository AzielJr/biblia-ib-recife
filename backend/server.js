import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// --- ROTAS DA BÍBLIA ---

app.get('/api/livros', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, nome, abbrev, testamento, autor, capitulos, grupo, id_livro FROM biblia_livros ORDER BY id'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/livros/:id_livro', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM biblia_livros WHERE id_livro = ?',
      [req.params.id_livro]
    );
    res.json(rows[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Importante: Rota de busca DEVE vir antes da rota parametrizada :id_livro/:capitulo se houvesse conflito
app.get('/api/versiculos/buscar', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 3) {
      return res.status(400).json({ error: 'Mínimo 3 caracteres para busca' });
    }
    
    const [rows] = await pool.query(
      `SELECT v.*, l.nome as livro_nome, l.abbrev 
       FROM biblia_versiculo v 
       JOIN biblia_livros l ON v.id_livro = l.id_livro 
       WHERE v.texto LIKE ? 
       ORDER BY v.id_livro, v.capitulo, v.versiculo 
       LIMIT 100`,
      [`%${q}%`]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/versiculos/:id_livro/:capitulo', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM biblia_versiculo WHERE id_livro = ? AND capitulo = ? ORDER BY versiculo',
      [req.params.id_livro, req.params.capitulo]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- ROTAS DO CANTOR CRISTÃO ---

app.get('/api/hinos', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, numero, titulo, rodape FROM biblia_cc ORDER BY numero'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// !!! ROTA DE BUSCA PRIMEIRO (Para não ser confundida com :numero) !!!
app.get('/api/hinos/buscar', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]); 

    console.log(`Buscando hinos: ${q}`);
    
    const numero = parseInt(q);
    const isNumero = !isNaN(numero);
    
    let query = '';
    let params = [];

    if (isNumero) {
      query = 'SELECT * FROM biblia_cc WHERE numero = ? LIMIT 1';
      params = [numero];
    } else {
      query = `
        SELECT * FROM biblia_cc 
        WHERE titulo LIKE ? OR hino LIKE ? 
        ORDER BY 
          CASE 
            WHEN titulo LIKE ? THEN 1 
            ELSE 2 
          END,
          numero
        LIMIT 50
      `;
      const termo = `%${q}%`;
      const termoInicio = `${q}%`;
      params = [termo, termo, termoInicio];
    }

    const [rows] = await pool.query(query, params);
    res.json(rows);

  } catch (error) {
    console.error('ERRO CRÍTICO NA BUSCA:', error);
    res.status(200).json([]); 
  }
});

// Rota parametrizada DEPOIS
app.get('/api/hinos/:numero', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM biblia_cc WHERE numero = ?',
      [req.params.numero]
    );
    res.json(rows[0] || null);
  } catch (error) {
    console.error(`Erro ao buscar hino ${req.params.numero}:`, error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
